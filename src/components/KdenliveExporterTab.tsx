import React, { useState } from 'react';
import { MediaMatch } from '../types';
import { generateKdenliveXML, downloadKdenliveProject } from '../utils/kdenliveExporter';
import { Play, Download, Copy, Check, Sliders, Layers, Film, FileCode } from 'lucide-react';

interface KdenliveExporterTabProps {
  matches: MediaMatch[];
}

export const KdenliveExporterTab: React.FC<KdenliveExporterTabProps> = ({ matches }) => {
  const [projectName, setProjectName] = useState('Master_Restoration_2024');
  const [copied, setCopied] = useState(false);

  const matchedItems = matches.filter((m) => m.matchStatus === 'Master Available');
  const xmlOutput = generateKdenliveXML(matches, projectName);

  const handleCopyXML = () => {
    navigator.clipboard.writeText(xmlOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadXML = () => {
    downloadKdenliveProject(matches, projectName);
  };

  return (
    <div className="space-y-6">
      {/* Exporter Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              <Play className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Kdenlive Project Timeline Exporter (.kdenlive XML)</h2>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Automatically generate a multi-track Kdenlive project timeline file mapping your uncompressed 16:9 widescreen raw camera masters directly to your cropped 9:16 Facebook Reels & YouTube Shorts.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownloadXML}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition shadow-md flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download .kdenlive XML</span>
            </button>
          </div>
        </div>

        {/* Project Name Config */}
        <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center gap-3 text-xs">
          <label className="text-slate-400 font-medium">Kdenlive Project Title:</label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs rounded px-3 py-1 focus:outline-none focus:border-indigo-500 w-64"
          />
          <span className="text-slate-500">Target Profile: 3840x2160 @ 60fps Rec.709</span>
        </div>
      </div>

      {/* Visual Track Mapping Layout Preview */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span>Restoration Multi-Track NLE Layout Preview</span>
        </h3>

        {/* Track V2 */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-rose-400 flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mr-1 inline-block"></span>
              <span>Track V2: Cropped Social Reel Overlay (9:16 Aspect)</span>
            </span>
            <span className="text-slate-500 text-[11px]">Opacity: 50% Framing Reference</span>
          </div>
          <div className="flex space-x-2 overflow-x-auto py-1">
            {matches.map((m) => (
              <div
                key={`v2_${m.id}`}
                className="bg-rose-500/10 border border-rose-500/30 rounded p-2 text-[10px] min-w-[140px] text-rose-200 shrink-0"
              >
                <p className="font-bold truncate">{m.reelPost.title}</p>
                <p className="text-slate-400 text-[9px] mt-0.5">{m.reelPost.durationSec}s • {m.reelPost.aspectRatio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Track V1 */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-emerald-400 flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1 inline-block"></span>
              <span>Track V1: Raw Widescreen Masters (16:9 4K / 1080p)</span>
            </span>
            <span className="text-slate-500 text-[11px]">{matchedItems.length} Master Clips Ready</span>
          </div>
          <div className="flex space-x-2 overflow-x-auto py-1">
            {matches.map((m) => (
              <div
                key={`v1_${m.id}`}
                className={`border rounded p-2 text-[10px] min-w-[140px] shrink-0 ${
                  m.matchedLocalMaster
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-slate-900 border-dashed border-slate-800 text-slate-500'
                }`}
              >
                <p className="font-mono font-bold truncate">
                  {m.matchedLocalMaster ? m.matchedLocalMaster.fileName : '[ORPHANED] No Master'}
                </p>
                <p className="text-slate-400 text-[9px] mt-0.5">
                  {m.matchedLocalMaster ? `${m.matchedLocalMaster.resolution} • ${m.matchedLocalMaster.format}` : 'Missing Raw File'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Track A1 */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-indigo-400 flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 mr-1 inline-block"></span>
              <span>Track A1: Master Audio Stems (24-bit 48kHz WAV)</span>
            </span>
            <span className="text-slate-500 text-[11px]">Original High-Fidelity Audio</span>
          </div>
          <div className="flex space-x-2 overflow-x-auto py-1">
            {matches.map((m) => (
              <div
                key={`a1_${m.id}`}
                className="bg-indigo-500/10 border border-indigo-500/30 rounded p-2 text-[10px] min-w-[140px] text-indigo-200 shrink-0"
              >
                <p className="font-mono font-bold truncate">A1_AudioStem_{m.id.substring(0, 6)}</p>
                <p className="text-slate-400 text-[9px] mt-0.5">48kHz Sync</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Raw XML Inspector */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
        <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileCode className="w-4 h-4 text-indigo-400" />
            <span className="font-mono text-xs text-slate-300 font-semibold">{projectName}.kdenlive (XML Output)</span>
          </div>

          <button
            onClick={handleCopyXML}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition flex items-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
          </button>
        </div>

        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[350px] leading-relaxed scrollbar-thin scrollbar-thumb-slate-800">
          <code>{xmlOutput}</code>
        </pre>
      </div>
    </div>
  );
};
