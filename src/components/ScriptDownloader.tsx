import React, { useState } from 'react';
import { generatePythonAuditorScript } from '../utils/pythonScriptGenerator';
import { Code2, Download, Copy, Check, Terminal, FileCode, Play, ExternalLink, HardDrive, Cpu } from 'lucide-react';

export const ScriptDownloader: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const scriptContent = generatePythonAuditorScript();

  const handleCopy = () => {
    navigator.clipboard.writeText(scriptContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPy = () => {
    const blob = new Blob([scriptContent], { type: 'text/x-python;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '3way_media_auditor.py';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSh = () => {
    const shContent = `#!/bin/bash
# 3-Way Media Auditor Shell Launcher
echo "=================================================="
echo " Starting 3-Way Media Auditor Local Hard Drive Scan"
echo "=================================================="

python3 3way_media_auditor.py \\
  --scan-dir "/Volumes/RAW_MASTERS_4K" "/Volumes/PROD_BACKUP" \\
  --youtube-urls "https://youtube.com/shorts/sample1" \\
  --facebook-urls "https://facebook.com/reel/sample1" \\
  --date-tolerance 3 \\
  --out drive_audit_results.csv

echo "Done! Produced 'drive_audit_results.csv' and 'master_media_inventory.csv'."
echo "Now drag 'drive_audit_results.csv' back into Google AI Studio!"
`;
    const blob = new Blob([shContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'run_audit.sh';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadBat = () => {
    const batContent = `@echo off
REM 3-Way Media Auditor Windows Batch Launcher
echo ==================================================
echo Starting 3-Way Media Auditor Windows Drive Scan
echo ==================================================

python 3way_media_auditor.py --scan-dir "D:\\Media\\Footage" "E:\\Backups" --out drive_audit_results.csv

echo.
echo Audit Finished! Output saved to drive_audit_results.csv
pause
`;
    const blob = new Blob([batContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'run_audit.bat';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Intro Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Standalone Python Audit Script (`3way_media_auditor.py`)</h2>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                Run this standalone Python script on your Mac, Windows, or Linux machine to scan uncompressed raw drive footage, probe resolutions/aspect ratios (16:9 vs 9:16), fetch social reel metadata, and generate `drive_audit_results.csv`.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPy}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition flex items-center space-x-1.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download .py Script</span>
            </button>
            <button
              onClick={handleDownloadSh}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium rounded-lg transition flex items-center space-x-1"
            >
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              <span>Mac/Linux .sh</span>
            </button>
            <button
              onClick={handleDownloadBat}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium rounded-lg transition flex items-center space-x-1"
            >
              <FileCode className="w-3.5 h-3.5 text-emerald-400" />
              <span>Windows .bat</span>
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Step-by-Step Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center space-x-2 text-amber-400 font-bold mb-2">
            <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-[11px]">1</span>
            <span>Download & Save Script</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Download <code className="text-amber-300 font-mono">3way_media_auditor.py</code> to your local machine or external hard drive folder where your video media resides.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-2">
            <span className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-[11px]">2</span>
            <span>Execute Scan in Terminal</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Run <code className="text-indigo-300 font-mono">python 3way_media_auditor.py --scan-dir "/Volumes/RAW"</code>. Uses native tools or ffprobe to extract resolution/aspect ratio metadata.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold mb-2">
            <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-[11px]">3</span>
            <span>Drop CSV Back to AI Studio</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Once finished, take generated <code className="text-emerald-300 font-mono">drive_audit_results.csv</code> and drop it back into this app or AI Studio to build Kdenlive project timelines!
          </p>
        </div>
      </div>

      {/* Code Editor Preview */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
        <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            <span className="ml-2 font-mono text-xs text-slate-300 font-semibold">3way_media_auditor.py</span>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition flex items-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied Code!' : 'Copy Code'}</span>
          </button>
        </div>

        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[500px] leading-relaxed scrollbar-thin scrollbar-thumb-slate-800">
          <code>{scriptContent}</code>
        </pre>
      </div>
    </div>
  );
};
