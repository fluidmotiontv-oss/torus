/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LocalMediaFile, SocialMediaPost, MediaMatch } from './types';
import { SAMPLE_LOCAL_FILES, SAMPLE_SOCIAL_POSTS, INITIAL_MATCHES } from './data/sampleAudits';
import { matchReelsWithLocalMasters } from './utils/matchingEngine';
import { matchesToCSV, downloadCSV, parseCSV } from './utils/csvParser';
import { downloadKdenliveProject } from './utils/kdenliveExporter';
import { HeaderNavbar } from './components/HeaderNavbar';
import { MasterMatchingTab } from './components/MasterMatchingTab';
import { ScriptDownloader } from './components/ScriptDownloader';
import { LocalDriveScanTab } from './components/LocalDriveScanTab';
import { SocialAuditTab } from './components/SocialAuditTab';
import { KdenliveExporterTab } from './components/KdenliveExporterTab';
import { AIPromptGeneratorTab } from './components/AIPromptGeneratorTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('matching');
  const [localFiles, setLocalFiles] = useState<LocalMediaFile[]>(SAMPLE_LOCAL_FILES);
  const [socialPosts, setSocialPosts] = useState<SocialMediaPost[]>(SAMPLE_SOCIAL_POSTS);
  const [matches, setMatches] = useState<MediaMatch[]>(INITIAL_MATCHES);

  // Recalculate matches when files or social posts change
  const handleRecalculateMatches = () => {
    const updatedMatches = matchReelsWithLocalMasters(localFiles, socialPosts, 3);
    setMatches(updatedMatches);
  };

  // Add new local media file
  const handleAddLocalFile = (file: LocalMediaFile) => {
    const updated = [file, ...localFiles];
    setLocalFiles(updated);
    setMatches(matchReelsWithLocalMasters(updated, socialPosts, 3));
  };

  // Remove local media file
  const handleRemoveLocalFile = (id: string) => {
    const updated = localFiles.filter((f) => f.id !== id);
    setLocalFiles(updated);
    setMatches(matchReelsWithLocalMasters(updated, socialPosts, 3));
  };

  // Add new social post
  const handleAddSocialPost = (post: SocialMediaPost) => {
    const updated = [post, ...socialPosts];
    setSocialPosts(updated);
    setMatches(matchReelsWithLocalMasters(localFiles, updated, 3));
  };

  // Remove social post
  const handleRemoveSocialPost = (id: string) => {
    const updated = socialPosts.filter((p) => p.id !== id);
    setSocialPosts(updated);
    setMatches(matchReelsWithLocalMasters(localFiles, updated, 3));
  };

  // Manual override for a match
  const handleManualOverride = (matchId: string, newMasterId: string | null) => {
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id === matchId) {
          const newMaster = localFiles.find((lf) => lf.id === newMasterId);
          return {
            ...m,
            matchedLocalMaster: newMaster,
            matchStatus: newMaster ? 'Master Available' : 'Orphaned Reel',
            confidenceScore: newMaster ? 100 : 0,
            confidenceLabel: newMaster ? 'Exact Match' : 'No Master Found',
            recommendedKdenliveTrack: newMaster ? 'V1_Master' : 'V2_Overlay_Cropped',
            matchReasons: newMaster
              ? ['User manually verified and matched local widescreen raw master.']
              : ['Unlinked master file.'],
          };
        }
        return m;
      })
    );
  };

  // Import CSV data
  const handleImportCSV = (csvText: string) => {
    const parsedRows = parseCSV(csvText);
    if (parsedRows.length > 0) {
      // Re-trigger auto match with existing lists
      handleRecalculateMatches();
    }
  };

  // Reset to sample datasets
  const handleResetDemoData = () => {
    setLocalFiles(SAMPLE_LOCAL_FILES);
    setSocialPosts(SAMPLE_SOCIAL_POSTS);
    setMatches(INITIAL_MATCHES);
  };

  const matchedCount = matches.filter((m) => m.matchStatus === 'Master Available').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      <HeaderNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        matchedCount={matchedCount}
        totalCount={matches.length}
        onExportCSV={() => downloadCSV(matchesToCSV(matches), 'master_media_inventory.csv')}
        onExportKdenlive={() => downloadKdenliveProject(matches, 'Master_Restoration_Project')}
        onResetDemoData={handleResetDemoData}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'matching' && (
          <MasterMatchingTab
            matches={matches}
            allLocalFiles={localFiles}
            onManualOverride={handleManualOverride}
            onExportCSV={() => downloadCSV(matchesToCSV(matches), 'master_media_inventory.csv')}
            onExportKdenlive={() => downloadKdenliveProject(matches, 'Master_Restoration_Project')}
            onOpenAIStudio={() => setActiveTab('ai_studio')}
          />
        )}

        {activeTab === 'python' && <ScriptDownloader />}

        {activeTab === 'local_drive' && (
          <LocalDriveScanTab
            localFiles={localFiles}
            onAddLocalFile={handleAddLocalFile}
            onRemoveLocalFile={handleRemoveLocalFile}
            onImportCSV={handleImportCSV}
          />
        )}

        {activeTab === 'social_audit' && (
          <SocialAuditTab
            socialPosts={socialPosts}
            onAddSocialPost={handleAddSocialPost}
            onRemoveSocialPost={handleRemoveSocialPost}
          />
        )}

        {activeTab === 'kdenlive' && <KdenliveExporterTab matches={matches} />}

        {activeTab === 'ai_studio' && <AIPromptGeneratorTab matches={matches} />}
      </main>
    </div>
  );
}
