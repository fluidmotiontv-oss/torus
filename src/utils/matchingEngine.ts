import { LocalMediaFile, SocialMediaPost, MediaMatch } from '../types';

export function matchReelsWithLocalMasters(
  localFiles: LocalMediaFile[],
  socialPosts: SocialMediaPost[],
  dateToleranceDays: number = 3
): MediaMatch[] {
  return socialPosts.map((post) => {
    let bestMatch: LocalMediaFile | undefined = undefined;
    let maxScore = 0;
    let matchReasons: string[] = [];

    const postDate = new Date(post.publishedDate);

    localFiles.forEach((file) => {
      let score = 0;
      const fileReasons: string[] = [];

      // 1. Date proximity test
      const fileDate = new Date(file.creationDate);
      const diffTime = Math.abs(postDate.getTime() - fileDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 1) {
        score += 50;
        fileReasons.push(`Creation/Publish date matches within 24h (${file.creationDate}).`);
      } else if (diffDays <= dateToleranceDays) {
        score += 35;
        fileReasons.push(`Creation date matches within ${diffDays}-day window.`);
      } else if (diffDays <= 14) {
        score += 15;
        fileReasons.push(`Creation date within 2-week range (${diffDays} days).`);
      }

      // 2. Title & Keywords fuzzy match
      const reelText = `${post.title} ${post.caption}`.toLowerCase();
      const fileNameLower = file.fileName.toLowerCase();
      const stopWords = new Set(['mov', 'mp4', 'the', 'a', 'in', 'and', 'raw', 'video', 'clip', 'master', '4k', '1080p']);

      const keywords = reelText
        .replace(/[^a-z0-9 ]/gi, '')
        .split(/\s+/)
        .filter((w) => w.length > 2 && !stopWords.has(w));

      let matchedKeywords: string[] = [];
      keywords.forEach((word) => {
        if (fileNameLower.includes(word)) {
          matchedKeywords.push(word);
        }
      });

      if (matchedKeywords.length >= 2) {
        score += 35;
        fileReasons.push(`Multiple keywords matched in filename: [${matchedKeywords.join(', ')}]`);
      } else if (matchedKeywords.length === 1) {
        score += 20;
        fileReasons.push(`Keyword match in filename: '${matchedKeywords[0]}'`);
      }

      // 3. Aspect ratio match: 16:9 master for 9:16 vertical social post
      if (post.isVerticalCropped && (file.aspectRatio === '16:9' || file.resolution.includes('3840') || file.resolution.includes('1920'))) {
        score += 15;
        fileReasons.push(`Full widescreen 16:9 master available (${file.resolution}) to replace vertical 9:16 crop.`);
      }

      if (score > maxScore) {
        maxScore = score;
        bestMatch = file;
        matchReasons = fileReasons;
      }
    });

    const confidenceScore = Math.min(maxScore, 99);

    let status: MediaMatch['matchStatus'] = 'Orphaned Reel';
    let label: MediaMatch['confidenceLabel'] = 'No Master Found';
    let track: MediaMatch['recommendedKdenliveTrack'] = 'V2_Overlay_Cropped';

    if (bestMatch && confidenceScore >= 40) {
      status = 'Master Available';
      track = 'V1_Master';
      if (confidenceScore >= 90) {
        label = 'Exact Match';
      } else if (confidenceScore >= 70) {
        label = 'High Match';
      } else {
        label = 'Possible Match';
      }
    } else {
      matchReasons = [
        `No local widescreen master raw file found in scanned drive within date (+/- ${dateToleranceDays} days) or keyword tolerance.`
      ];
    }

    return {
      id: `match_${post.id}_${bestMatch ? bestMatch.id : 'none'}`,
      reelPost: post,
      matchedLocalMaster: bestMatch,
      matchStatus: status,
      confidenceScore,
      confidenceLabel: label,
      matchReasons,
      recommendedKdenliveTrack: track,
      timeOffsetSec: bestMatch ? Math.floor(bestMatch.durationSec * 0.15) : 0,
      notes: bestMatch
        ? `Widescreen master available on ${bestMatch.driveName || 'Local Drive'}. Recommended for Kdenlive track V1.`
        : 'Orphaned social post. Flagged for drive rescan or backup recovery.'
    };
  });
}
