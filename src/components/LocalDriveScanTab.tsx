import React, { useState } from 'react';
import { LocalMediaFile } from '../types';
import { parseCSV } from '../utils/csvParser';
import { HardDrive, Upload, Plus, FileVideo, FileAudio, Folder, Trash2, CheckCircle2, Film } from 'lucide-react';

interface LocalDriveScanTabProps {
  localFiles: LocalMediaFile[];
  onAddLocalFile: (file: LocalMediaFile) => void;
  onRemoveLocalFile: (id: string) => void;
  onImportCSV: (csvText: string) => void;
}

export const LocalDriveScanTab: React.FC<LocalDriveScanTabProps> = ({
  localFiles,
  onAddLocalFile,
  onRemoveLocalFile,
  onImportCSV,
}) => {
  const [newPath, setNewPath] = useState('/Volumes/RAW_MASTERS_4K/2024/');
  const [newFileName, setNewFileName] = useState('');
  const [newResolution, setNewResolution] = useState('3840x2160');
  const [newAspectRatio, setNewAspectRatio] = useState<'16:9' | '9:16' | '4:3'>('16:9');
  const [newDuration, setNewDuration] = useState('300');
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) onImportCSV(text);
      };
      reader.readAsText(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) onImportCSV(text);
      };
      reader.readAsText(file);
    }
  };

  const handleAddCustomFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const ext = newFileName.split('.').pop()?.toUpperCase() || 'MOV';
    const isAudio = ['WAV', 'MP3', 'AIFF'].includes(ext);

    const newFile: LocalMediaFile = {
      id: `custom_${Date.now()}`,
      fileName: newFileName,
      filePath: `${newPath.replace(/\/$/, '')}/${newFileName}`,
      fileSizeMb: Math.floor(Math.random() * 3000) + 500,
      mediaType: isAudio ? 'audio' : 'video',
      resolution: isAudio ? 'N/A' : newResolution,
      aspectRatio: isAudio ? 'Unknown' : newAspectRatio,
      durationSec: parseInt(newDuration) || 180,
      creationDate: new Date().toISOString().split('T')[0],
      format: ext,
      driveName: newPath.split('/')[2] || 'LocalDrive',
      notes: 'Manually added to audit inventory.'
    };

    onAddLocalFile(newFile);
    setNewFileName('');
  };

  return (
    <div className="space-y-6">
      {/* CSV Drag and Drop Box */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`bg-slate-900 border-2 border-dashed rounded-xl p-6 text-center transition-all ${
          dragActive ? 'border-amber-400 bg-amber-500/10' : 'border-slate-800 hover:border-slate-700'
        }`}
      >
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center mx-auto mb-3">
          <Upload className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-200 text-sm">Drop `drive_audit_results.csv` or `master_media_inventory.csv` Here</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
          Import local drive scan results exported from python auditor or AI Studio.
        </p>
        <label className="mt-4 inline-block px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg cursor-pointer transition border border-slate-700">
          <span>Select CSV File</span>
          <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Manual File Registration Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2 mb-4">
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Register Local Raw File Manually</span>
        </h3>

        <form onSubmit={handleAddCustomFile} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">File Name (.mov, .mp4, .wav)</label>
            <input
              type="text"
              required
              placeholder="e.g. 2024_GOPRO_STUNT_001.MOV"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-200 placeholder-slate-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Root Directory Path</label>
            <input
              type="text"
              value={newPath}
              onChange={(e) => setNewPath(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-200 font-mono text-[11px]"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Resolution</label>
            <select
              value={newResolution}
              onChange={(e) => {
                setNewResolution(e.target.value);
                setNewAspectRatio(e.target.value.includes('1080x1920') ? '9:16' : '16:9');
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-200"
            >
              <option value="3840x2160">3840x2160 (4K Widescreen 16:9)</option>
              <option value="1920x1080">1920x1080 (1080p Widescreen 16:9)</option>
              <option value="1080x1920">1080x1920 (9:16 Vertical Clip)</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Duration (Sec)</label>
            <input
              type="number"
              value={newDuration}
              onChange={(e) => setNewDuration(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-slate-200"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded transition text-xs"
            >
              Add Raw File
            </button>
          </div>
        </form>
      </div>

      {/* Scanned Files List */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HardDrive className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-slate-200 text-sm">Scanned Local Drive Inventory ({localFiles.length} files)</h3>
          </div>
        </div>

        <div className="divide-y divide-slate-800/60">
          {localFiles.map((file) => (
            <div key={file.id} className="p-4 flex items-center justify-between hover:bg-slate-800/40 transition text-xs">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  file.mediaType === 'audio'
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {file.mediaType === 'audio' ? <FileAudio className="w-4 h-4" /> : <FileVideo className="w-4 h-4" />}
                </div>

                <div className="overflow-hidden">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-slate-200 text-xs truncate">{file.fileName}</span>
                    <span className={`px-1.5 py-0.2 rounded font-mono font-bold text-[10px] ${
                      file.aspectRatio === '16:9'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {file.aspectRatio}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">{file.filePath}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-slate-400 text-right shrink-0 ml-4">
                <div className="hidden sm:block">
                  <p className="text-slate-200 font-medium">{file.resolution}</p>
                  <p className="text-[10px] text-slate-500">{file.durationSec}s • {file.fileSizeMb}MB</p>
                </div>

                <div className="hidden md:block text-right">
                  <p className="text-slate-300">{file.creationDate}</p>
                  <p className="text-[10px] text-slate-500">{file.driveName || 'Local'}</p>
                </div>

                <button
                  onClick={() => onRemoveLocalFile(file.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 transition"
                  title="Remove file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
