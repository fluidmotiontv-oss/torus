export type AspectRatioType = '16:9' | '9:16' | '4:3' | '1:1' | 'Unknown';
export type MediaType = 'video' | 'audio' | 'project';
export type SourcePlatform = 'Local Drive' | 'YouTube' | 'Facebook Reels' | 'Instagram Reels';

export interface LocalMediaFile {
  id: string;
  fileName: string;
  filePath: string;
  fileSizeMb: number;
  mediaType: MediaType;
  resolution: string; // e.g., "3840x2160", "1920x1080", "1080x1920"
  aspectRatio: AspectRatioType;
  durationSec: number;
  creationDate: string; // ISO string YYYY-MM-DD
  modifiedDate?: string;
  format: string; // .mp4, .mov, .mkv, .wav, .prproj, .kdenlive
  driveName?: string;
  notes?: string;
}

export interface SocialMediaPost {
  id: string;
  platform: 'YouTube' | 'Facebook Reels' | 'Instagram Reels';
  title: string;
  caption: string;
  url: string;
  publishedDate: string; // YYYY-MM-DD
  durationSec: number;
  aspectRatio: AspectRatioType; // Usually 9:16 for Reels/Shorts
  isVerticalCropped: boolean;
  views?: number;
  likes?: number;
  thumbnailUrl?: string;
  tags?: string[];
}

export interface MediaMatch {
  id: string;
  reelPost: SocialMediaPost;
  matchedLocalMaster?: LocalMediaFile;
  matchStatus: 'Master Available' | 'Orphaned Reel' | 'Partial Match' | 'Unused Master';
  confidenceScore: number; // 0 to 100
  confidenceLabel: 'Exact Match' | 'High Match' | 'Possible Match' | 'No Master Found';
  matchReasons: string[];
  recommendedKdenliveTrack: 'V1_Master' | 'V2_Overlay_Cropped' | 'A1_MasterAudio';
  timeOffsetSec?: number; // Estimated offset in master clip
  notes?: string;
}

export interface MasterInventoryRow {
  ID: string;
  FileName: string;
  SourceType: string;
  AspectRatio: string;
  Resolution: string;
  DurationSec: number;
  CreationDate: string;
  FilePath: string;
  SocialTitle: string;
  SocialURL: string;
  MatchStatus: string;
  MatchedMasterFile: string;
  MatchConfidence: string;
  MatchReason: string;
  KdenliveTrack: string;
  Notes: string;
}

export interface AuditProjectConfig {
  localScanDirectories: string[];
  youtubeUrls: string[];
  facebookReelUrls: string[];
  dateToleranceDays: number;
  durationToleranceSec: number;
  autoMatchThreshold: number; // 0-100
}
