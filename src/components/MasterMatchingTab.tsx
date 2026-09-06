import React, { useState } from 'react';
import { MediaMatch, LocalMediaFile } from '../types';
import { CheckCircle2, AlertTriangle, HelpCircle, Film, HardDrive, ArrowRight, ExternalLink, Search, Filter, Sparkles, Sliders, Layers, ChevronRight } from 'lucide-react';

interface MasterMatchingTabProps {
  matches: MediaMatch[];
  allLocalFiles: LocalMediaFile[];
  onManualOverride: (matchId: string, newMasterId: string | null) => void;
  onExportCSV: () => void;
  onExportKdenlive: () => void;
  onOpenAIStudio: () => void;
}

export const MasterMatchingTab: React.FC<MasterMatchingTabProps> = ({
  matches,
  allLocalFiles,
  onManualOverride,
  onExportCSV,
  onExportKdenlive,
  onOpenAIStudio,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMatch, setSelectedMatch] = useState<MediaMatch | null>(null);

  const matchedCount = matches.filter((m) => m.matchStatus === 'Master Available').length;
  const orphanedCount = matches.filter((m) => m.matchStatus === 'Orphaned Reel').length;

  const filteredMatches = matches.filter((match) => {
    const post = match.reelPost;
    const master = match.matchedLocalMaster;

    // Status filter
    if (filterStatus === 'matched' && match.matchStatus !== 'Master Available') return false;
    if (filterStatus === 'orphaned' && match.matchStatus !== 'Orphaned Reel') return false;

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchText = `${post.title} ${post.caption} ${post.platform} ${master?.fileName || ''} ${master?.filePath || ''}`.toLowerCase();
      if (!matchText.includes(q)) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Total Social Clips Audited</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{matches.length}</p>
            <p className="text-xs text-slate-500 mt-0.5">YouTube Shorts & Facebook Reels</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Film className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-4 flex items-center justify-between bg-gradient-to-br from-emerald-950/20 to-slate-900">
          <div>
            <p className="text-xs font-medium text-emerald-400">Widescreen Masters Found</p>
            <p className="text-2xl font-bold text-emerald-300 mt-1">{matchedCount}</p>
            <p className="text-xs text-emerald-500/80 mt-0.5">Ready for 16:9 NLE Restoration</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-4 flex items-center justify-between bg-gradient-to-br from-amber-950/20 to-slate-900">
          <div>
            <p className="text-xs font-medium text-amber-400">Orphaned Social Reels</p>
            <p className="text-2xl font-bold text-amber-300 mt-1">{orphanedCount}</p>
            <p className="text-xs text-amber-500/80 mt-0.5">No Local Widescreen Backup</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Restoration Readiness</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">
              {matches.length > 0 ? Math.round((matchedCount / matches.length) * 100) : 0}%
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Match Accuracy & Confidence</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-amber-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reel titles, raw filenames, paths..."
            className="w-full bg-slate-800/80 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Status Filter Buttons */}
        <div className="flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
              filterStatus === 'all'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Clips ({matches.length})
          </button>
          <button
            onClick={() => setFilterStatus('matched')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
              filterStatus === 'matched'
                ? 'bg-emerald-500 text-slate-950 font-semibold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Master Available ({matchedCount})
          </button>
          <button
            onClick={() => setFilterStatus('orphaned')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
              filterStatus === 'orphaned'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Orphaned Reels ({orphanedCount})
          </button>
        </div>
      </div>

      {/* Side-by-side Matching Grid */}
      <div className="space-y-4">
        {filteredMatches.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">
            <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-medium">No matching media records found</p>
            <p className="text-slate-500 text-xs mt-1">Try clearing your search query or selecting a different status filter.</p>
          </div>
        ) : (
          filteredMatches.map((match) => {
            const reel = match.reelPost;
            const master = match.matchedLocalMaster;
            const isMatched = match.matchStatus === 'Master Available';

            return (
              <div
                key={match.id}
                className={`bg-slate-900 border rounded-xl overflow-hidden transition-all duration-200 ${
                  isMatched ? 'border-emerald-500/30 hover:border-emerald-500/60' : 'border-amber-500/30 hover:border-amber-500/60'
                }`}
              >
                {/* Header Banner */}
                <div className="bg-slate-950/60 px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                        reel.platform === 'Facebook Reels'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {reel.platform}
                    </span>
                    <span className="text-slate-400">Published: {reel.publishedDate}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">Duration: {reel.durationSec}s</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] flex items-center space-x-1 ${
                        isMatched
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {isMatched ? <CheckCircle2 className="w-3 h-3 mr-1 inline" /> : <AlertTriangle className="w-3 h-3 mr-1 inline" />}
                      <span>{match.matchStatus}</span>
                      <span className="text-slate-400 font-normal">({match.confidenceScore}%)</span>
                    </span>
                  </div>
                </div>

                {/* 2-Column Split: Cropped Social Clip vs Widescreen Master */}
                <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                  {/* Left Column: 9:16 Social Reel */}
                  <div className="md:col-span-5 bg-slate-950/40 rounded-lg p-3.5 border border-slate-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase tracking-wider">
                          Cropped Social Clip ({reel.aspectRatio})
                        </span>
                        <a
                          href={reel.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-slate-200 text-xs flex items-center space-x-1"
                        >
                          <span>Open URL</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <h3 className="font-semibold text-slate-100 text-sm leading-snug line-clamp-2">{reel.title}</h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 italic">{reel.caption}</p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Aspect: <strong className="text-rose-300">9:16 Vertical</strong></span>
                      <span>Target Track: <strong className="text-indigo-300">{match.recommendedKdenliveTrack}</strong></span>
                    </div>
                  </div>

                  {/* Middle Arrow Connector */}
                  <div className="md:col-span-1 flex items-center justify-center my-1 md:my-0">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                      <ArrowRight className="w-4 h-4 hidden md:block" />
                      <ChevronRight className="w-4 h-4 md:hidden" />
                    </div>
                  </div>

                  {/* Right Column: 16:9 Widescreen Master Raw File */}
                  <div className={`md:col-span-6 rounded-lg p-3.5 border flex flex-col justify-between ${
                    master ? 'bg-slate-950/40 border-emerald-500/20' : 'bg-slate-950/80 border-dashed border-slate-800'
                  }`}>
                    {master ? (
                      <>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wider">
                              Uncompressed 16:9 Raw Master
                            </span>
                            <span className="text-xs text-slate-400 font-mono">{master.resolution}</span>
                          </div>

                          <h4 className="font-mono text-xs font-bold text-emerald-300 break-all">{master.fileName}</h4>
                          <p className="text-[11px] font-mono text-slate-400 mt-1 break-all bg-slate-900/80 p-1.5 rounded border border-slate-800">
                            {master.filePath}
                          </p>

                          <div className="mt-2.5 text-xs text-slate-300 space-y-1">
                            <p className="text-slate-400 text-[11px]">
                              <strong className="text-slate-200">Match Evidence:</strong> {match.matchReasons.join(' ')}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                          <span>Created: <strong className="text-slate-200">{master.creationDate}</strong></span>
                          <span>Format: <strong className="text-slate-200">{master.format} ({master.fileSizeMb} MB)</strong></span>
                          <span>Drive: <strong className="text-slate-200">{master.driveName || 'Local'}</strong></span>
                        </div>
                      </>
                    ) : (
                      <div className="my-auto py-4 text-center">
                        <AlertTriangle className="w-8 h-8 text-amber-400/80 mx-auto mb-2" />
                        <p className="text-xs font-semibold text-amber-300">No Widescreen Master Matched</p>
                        <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                          No local 16:9 raw camera file matched within date or keyword tolerance.
                        </p>

                        {/* Manual override selector */}
                        <div className="mt-3 inline-block text-left">
                          <label className="text-[11px] text-slate-400 block mb-1 font-medium">Link Master File Manually:</label>
                          <select
                            value={master ? (master as LocalMediaFile).id : ''}
                            onChange={(e) => onManualOverride(match.id, e.target.value || null)}
                            className="bg-slate-800 text-xs text-slate-200 border border-slate-700 rounded px-2 py-1 focus:outline-none focus:border-amber-500"
                          >
                            <option value="">-- Select Master File --</option>
                            {allLocalFiles.map((lf) => (
                              <option key={lf.id} value={lf.id}>
                                {lf.fileName} ({lf.resolution}, {lf.creationDate})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          Showing <strong className="text-slate-200">{filteredMatches.length}</strong> of <strong className="text-slate-200">{matches.length}</strong> audited media records.
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={onExportCSV}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition"
          >
            Download master_media_inventory.csv
          </button>
          <button
            onClick={onOpenAIStudio}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-bold text-xs rounded-lg transition shadow-md flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Feed Back to AI Studio</span>
          </button>
        </div>
      </div>
    </div>
  );
};
