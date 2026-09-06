import { MediaMatch, MasterInventoryRow } from '../types';

export function matchesToCSV(matches: MediaMatch[]): string {
  const headers = [
    'ID',
    'File_Name',
    'Source_Type',
    'Aspect_Ratio',
    'Resolution',
    'Duration_Sec',
    'Creation_Date',
    'File_Path',
    'Social_Title',
    'Social_URL',
    'Match_Status',
    'Matched_Master_File',
    'Match_Confidence',
    'Match_Reason',
    'Kdenlive_Track',
    'Notes'
  ];

  const rows = matches.map((m) => {
    const post = m.reelPost;
    const master = m.matchedLocalMaster;

    return [
      m.id,
      master ? master.fileName : 'N/A',
      post.platform,
      post.aspectRatio,
      master ? master.resolution : 'N/A',
      post.durationSec,
      post.publishedDate,
      master ? master.filePath : 'N/A',
      `"${post.title.replace(/"/g, '""')}"`,
      post.url,
      m.matchStatus === 'Master Available' ? 'Widescreen Masters Available' : 'Orphaned Reel (No Master)',
      master ? master.fileName : 'N/A',
      `${m.confidenceScore}% (${m.confidenceLabel})`,
      `"${m.matchReasons.join(' | ').replace(/"/g, '""')}"`,
      m.recommendedKdenliveTrack,
      `"${(m.notes || '').replace(/"/g, '""')}"`
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function downloadCSV(csvContent: string, fileName: string = 'master_media_inventory.csv') {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseCSV(csvText: string): Partial<MasterInventoryRow>[] {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
  const results: Partial<MasterInventoryRow>[] = [];

  for (let i = 1; i < lines.length; i++) {
    // Simple naive CSV line splitter respecting quotes
    const rowRaw = lines[i];
    const cells: string[] = [];
    let inQuotes = false;
    let currentCell = '';

    for (let c = 0; c < rowRaw.length; c++) {
      const char = rowRaw[c];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        cells.push(currentCell.trim());
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
    cells.push(currentCell.trim());

    const item: Record<string, string> = {};
    headers.forEach((h, idx) => {
      item[h] = cells[idx] || '';
    });

    results.push(item as unknown as Partial<MasterInventoryRow>);
  }

  return results;
}
