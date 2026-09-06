import { MediaMatch } from '../types';

export function generateKdenliveXML(matches: MediaMatch[], projectName: string = 'Master_Restoration_Project'): string {
  const dateStr = new Date().toISOString();
  
  // Construct producers & tracks XML entries
  let producersXml = '';
  let playlistV1Xml = ''; // Widescreen Masters Track V1
  let playlistV2Xml = ''; // Cropped Social Reels Overlay Track V2
  let playlistA1Xml = ''; // Audio Masters Track A1

  matches.forEach((match, index) => {
    const producerId = `producer_${index + 1}`;
    const reel = match.reelPost;
    const master = match.matchedLocalMaster;

    if (master) {
      producersXml += `
  <producer id="${producerId}" in="00:00:00.000" out="00:05:00.000">
    <property name="resource">${escapeXml(master.filePath)}</property>
    <property name="kdenlive:clipname">${escapeXml(master.fileName)}</property>
    <property name="kdenlive:folderid">-1</property>
    <property name="aspect_ratio">${master.aspectRatio === '16:9' ? '1.77778' : '0.5625'}</property>
    <property name="service">avformat</property>
  </producer>`;

      playlistV1Xml += `
    <entry producer="${producerId}" in="00:00:00.000" out="00:00:${Math.min(reel.durationSec, 59).toString().padStart(2, '0')}.000">
      <property name="kdenlive:master_restored">true</property>
      <property name="kdenlive:social_source">${escapeXml(reel.platform + ' - ' + reel.title)}</property>
    </entry>`;

      playlistA1Xml += `
    <entry producer="${producerId}" in="00:00:00.000" out="00:00:${Math.min(reel.durationSec, 59).toString().padStart(2, '0')}.000"/>`;
    } else {
      // Placeholder for orphaned reel
      playlistV2Xml += `
    <!-- Orphaned Reel Placeholder for: ${escapeXml(reel.title)} -->
    <blank length="00:00:${Math.min(reel.durationSec, 59).toString().padStart(2, '0')}.000"/>`;
    }
  });

  return `<?xml version='1.0' encoding='utf-8'?>
<mlt version="7.16.0" title="${escapeXml(projectName)}" producer="main_bin">
  <profile frame_rate_num="60" frame_rate_den="1" width="3840" height="2160" display_aspect_num="16" display_aspect_den="9" sample_aspect_num="1" sample_aspect_den="1" colorspace="709"/>
  ${producersXml}

  <playlist id="playlist_v1">
    <property name="kdenlive:track_name">Track V1: 16:9 Raw Masters (3840x2160)</property>
    ${playlistV1Xml}
  </playlist>

  <playlist id="playlist_v2">
    <property name="kdenlive:track_name">Track V2: 9:16 Social Overlay Clips</property>
    ${playlistV2Xml}
  </playlist>

  <playlist id="playlist_a1">
    <property name="kdenlive:track_name">Track A1: Master Audio Stems (48kHz)</property>
    ${playlistA1Xml}
  </playlist>

  <tractor id="maintractor" global_feed="1">
    <track producer="playlist_v1"/>
    <track producer="playlist_v2"/>
    <track producer="playlist_a1"/>
    <property name="kdenlive:project_title">${escapeXml(projectName)}</property>
    <property name="kdenlive:doc_properties_created">${dateStr}</property>
  </tractor>
</mlt>`;
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

export function downloadKdenliveProject(matches: MediaMatch[], projectName: string = 'Master_Restoration_Project') {
  const xmlContent = generateKdenliveXML(matches, projectName);
  const blob = new Blob([xmlContent], { type: 'application/xml;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${projectName}.kdenlive`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
