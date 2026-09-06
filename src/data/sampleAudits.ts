import { LocalMediaFile, SocialMediaPost, MediaMatch } from '../types';

export const SAMPLE_LOCAL_FILES: LocalMediaFile[] = [
  {
    id: 'local_001',
    fileName: '2024_06_15_CANYON_JUMP_RAW_001.MOV',
    filePath: '/Volumes/RAW_MASTERS_4K/2024/06_June/Canyon_Extreme/2024_06_15_CANYON_JUMP_RAW_001.MOV',
    fileSizeMb: 4250,
    mediaType: 'video',
    resolution: '3840x2160',
    aspectRatio: '16:9',
    durationSec: 485,
    creationDate: '2024-06-15',
    format: 'MOV',
    driveName: 'RAW_MASTERS_4K',
    notes: 'Sony A7SIII 4K 120fps Uncompressed Master - Canyon Stunt'
  },
  {
    id: 'local_002',
    fileName: 'GOPRO_HERO12_SWIM_RAW_042.MP4',
    filePath: '/Volumes/RAW_MASTERS_4K/2024/06_June/Lake_Session/GOPRO_HERO12_SWIM_RAW_042.MP4',
    fileSizeMb: 1890,
    mediaType: 'video',
    resolution: '3840x2160',
    aspectRatio: '16:9',
    durationSec: 320,
    creationDate: '2024-06-18',
    format: 'MP4',
    driveName: 'RAW_MASTERS_4K',
    notes: 'GoPro Hero 12 Black 4K 16:9 Raw'
  },
  {
    id: 'local_003',
    fileName: '2024_07_02_STUDIO_INTERVIEW_CAM_A.MP4',
    filePath: '/Volumes/PROD_BACKUP/Interviews/2024_07_02_STUDIO_INTERVIEW_CAM_A.MP4',
    fileSizeMb: 8500,
    mediaType: 'video',
    resolution: '1920x1080',
    aspectRatio: '16:9',
    durationSec: 1840,
    creationDate: '2024-07-02',
    format: 'MP4',
    driveName: 'PROD_BACKUP',
    notes: 'Studio Interview Full Take 1080p 60fps'
  },
  {
    id: 'local_004',
    fileName: '2024_07_02_STUDIO_INTERVIEW_AUDIO_48k.WAV',
    filePath: '/Volumes/PROD_BACKUP/Interviews/2024_07_02_STUDIO_INTERVIEW_AUDIO_48k.WAV',
    fileSizeMb: 320,
    mediaType: 'audio',
    resolution: 'N/A',
    aspectRatio: 'Unknown',
    durationSec: 1840,
    creationDate: '2024-07-02',
    format: 'WAV',
    driveName: 'PROD_BACKUP',
    notes: '24-bit 48kHz Master Audio Track'
  },
  {
    id: 'local_005',
    fileName: 'DRONE_4K_COASTLINE_SUNSET_009.MP4',
    filePath: '/Volumes/RAW_MASTERS_4K/2024/07_July/Drone/DRONE_4K_COASTLINE_SUNSET_009.MP4',
    fileSizeMb: 3100,
    mediaType: 'video',
    resolution: '3840x2160',
    aspectRatio: '16:9',
    durationSec: 215,
    creationDate: '2024-07-10',
    format: 'MP4',
    driveName: 'RAW_MASTERS_4K',
    notes: 'DJI Mavic 3 Cine 4K ProRes'
  },
  {
    id: 'local_006',
    fileName: 'Canyon_Jump_Master_Cut.kdenlive',
    filePath: '/Volumes/PROJECTS/2024/Canyon_Jump_Master_Cut.kdenlive',
    fileSizeMb: 12,
    mediaType: 'project',
    resolution: 'N/A',
    aspectRatio: '16:9',
    durationSec: 0,
    creationDate: '2024-06-16',
    format: 'kdenlive',
    driveName: 'PROJECTS',
    notes: 'Kdenlive NLE Edit Project File'
  },
  {
    id: 'local_007',
    fileName: '2024_07_20_URBAN_PARKOUR_RAW_088.MOV',
    filePath: '/Volumes/RAW_MASTERS_4K/2024/07_July/Parkour/2024_07_20_URBAN_PARKOUR_RAW_088.MOV',
    fileSizeMb: 5400,
    mediaType: 'video',
    resolution: '3840x2160',
    aspectRatio: '16:9',
    durationSec: 610,
    creationDate: '2024-07-20',
    format: 'MOV',
    driveName: 'RAW_MASTERS_4K',
    notes: 'Urban Parkour Master Widescreen Footage'
  }
];

export const SAMPLE_SOCIAL_POSTS: SocialMediaPost[] = [
  {
    id: 'social_001',
    platform: 'Facebook Reels',
    title: 'INSANE Canyon Cliff Jump! 😱 Must Watch 4K',
    caption: 'Watch until the end! Shot in June in the desert canyon. Unbelievable cliff jump attempt! #shorts #reels #viral',
    url: 'https://www.facebook.com/reel/9823412341920',
    publishedDate: '2024-06-16',
    durationSec: 42,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 124500,
    likes: 8900,
    thumbnailUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    tags: ['canyon', 'cliff jump', 'viral', 'reels']
  },
  {
    id: 'social_002',
    platform: 'YouTube',
    title: 'Underwater GoPro Challenge! Lake Water Clear as Crystal 🌊',
    caption: 'Deep lake dive testing the new camera rig. Full 4K original footage available in master drive.',
    url: 'https://youtube.com/shorts/abc123xyz89',
    publishedDate: '2024-06-19',
    durationSec: 58,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 89000,
    likes: 4200,
    thumbnailUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&q=80',
    tags: ['gopro', 'swimming', 'lake', 'underwater']
  },
  {
    id: 'social_003',
    platform: 'Facebook Reels',
    title: 'Studio Secrets: How We Film High Contrast Lighting 💡',
    caption: 'Quick breakdown from our July studio interview session. Sound on for 48k audio sample!',
    url: 'https://www.facebook.com/reel/110293849102',
    publishedDate: '2024-07-03',
    durationSec: 35,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 45000,
    likes: 2100,
    thumbnailUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80',
    tags: ['studio', 'interview', 'lighting', 'audio']
  },
  {
    id: 'social_004',
    platform: 'Facebook Reels',
    title: 'Sunset Drone Over California Coast line 🌅 #california',
    caption: 'Pure golden hour aerial view. Is 9:16 doing this sunset justice or should we upload full 16:9?',
    url: 'https://www.facebook.com/reel/554910293820',
    publishedDate: '2024-07-11',
    durationSec: 28,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 210000,
    likes: 18500,
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    tags: ['sunset', 'drone', 'coastline', 'california']
  },
  {
    id: 'social_005',
    platform: 'Facebook Reels',
    title: 'Rooftop Jump Failed?! Urban Parkour Reel 🏃‍♂️💨',
    caption: 'Insane parkour sequence downtown. Need to locate widescreen raw file to edit full documentary.',
    url: 'https://www.facebook.com/reel/882103940192',
    publishedDate: '2024-07-21',
    durationSec: 49,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 67000,
    likes: 3400,
    thumbnailUrl: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=400&q=80',
    tags: ['parkour', 'urban', 'jump', 'stunt']
  },
  {
    id: 'social_006',
    platform: 'Facebook Reels',
    title: 'Mystery Old Clip - Unknown Date & Drive ❓',
    caption: 'Found in archives! Vertical crop from an unindexed drive from 2022. Help us find the master!',
    url: 'https://www.facebook.com/reel/000999111222',
    publishedDate: '2022-11-12',
    durationSec: 15,
    aspectRatio: '9:16',
    isVerticalCropped: true,
    views: 12000,
    likes: 450,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=400&q=80',
    tags: ['archive', 'mystery', 'oldclip']
  }
];

export const INITIAL_MATCHES: MediaMatch[] = [
  {
    id: 'match_001',
    reelPost: SAMPLE_SOCIAL_POSTS[0],
    matchedLocalMaster: SAMPLE_LOCAL_FILES[0],
    matchStatus: 'Master Available',
    confidenceScore: 98,
    confidenceLabel: 'Exact Match',
    matchReasons: [
      'Creation date (2024-06-15) matches social post (2024-06-16) within 24h window.',
      'Title & caption keywords ("Canyon", "Jump", "Cliff") match file tag.',
      '4K 16:9 master resolution (3840x2160) available to restore vertical 9:16 crop.'
    ],
    recommendedKdenliveTrack: 'V1_Master',
    timeOffsetSec: 12,
    notes: 'Ideal match for Kdenlive 16:9 master reframing.'
  },
  {
    id: 'match_002',
    reelPost: SAMPLE_SOCIAL_POSTS[1],
    matchedLocalMaster: SAMPLE_LOCAL_FILES[1],
    matchStatus: 'Master Available',
    confidenceScore: 95,
    confidenceLabel: 'Exact Match',
    matchReasons: [
      'Date alignment (2024-06-18 vs 2024-06-19).',
      'Filename GoPro keyword match with caption text.',
      'Raw 4K 16:9 master file present in RAW_MASTERS_4K drive.'
    ],
    recommendedKdenliveTrack: 'V1_Master',
    timeOffsetSec: 45,
    notes: 'GoPro color profile LUT recommended.'
  },
  {
    id: 'match_003',
    reelPost: SAMPLE_SOCIAL_POSTS[2],
    matchedLocalMaster: SAMPLE_LOCAL_FILES[2],
    matchStatus: 'Master Available',
    confidenceScore: 92,
    confidenceLabel: 'High Match',
    matchReasons: [
      'Date match 2024-07-02 / 2024-07-03.',
      'Studio Interview video + 48kHz WAV audio master found in PROD_BACKUP.',
      'Crop duration (35s) is a sub-clip of 30-min raw interview take.'
    ],
    recommendedKdenliveTrack: 'V1_Master',
    timeOffsetSec: 310,
    notes: 'Sync with 2024_07_02_STUDIO_INTERVIEW_AUDIO_48k.WAV on Audio Track 1.'
  },
  {
    id: 'match_004',
    reelPost: SAMPLE_SOCIAL_POSTS[3],
    matchedLocalMaster: SAMPLE_LOCAL_FILES[4],
    matchStatus: 'Master Available',
    confidenceScore: 96,
    confidenceLabel: 'Exact Match',
    matchReasons: [
      'Drone coastline sunset date 2024-07-10 vs 2024-07-11.',
      'DJI 4K ProRes master available with high dynamic range.'
    ],
    recommendedKdenliveTrack: 'V1_Master',
    timeOffsetSec: 5,
    notes: 'Full 16:9 landscape version will significantly improve picture quality.'
  },
  {
    id: 'match_005',
    reelPost: SAMPLE_SOCIAL_POSTS[4],
    matchedLocalMaster: SAMPLE_LOCAL_FILES[6],
    matchStatus: 'Master Available',
    confidenceScore: 90,
    confidenceLabel: 'High Match',
    matchReasons: [
      'Urban Parkour recorded 2024-07-20 matched with 2024-07-21 Reel.',
      '3840x2160 raw master MOV found.'
    ],
    recommendedKdenliveTrack: 'V1_Master',
    timeOffsetSec: 180,
    notes: 'Includes high frame rate slow-mo section.'
  },
  {
    id: 'match_006',
    reelPost: SAMPLE_SOCIAL_POSTS[5],
    matchedLocalMaster: undefined,
    matchStatus: 'Orphaned Reel',
    confidenceScore: 0,
    confidenceLabel: 'No Master Found',
    matchReasons: [
      'No local 16:9 widescreen raw file found in scanned directories around 2022-11-12.',
      'Flagged as Orphaned Social Reel — requires drive rescan or backup recovery.'
    ],
    recommendedKdenliveTrack: 'V2_Overlay_Cropped',
    timeOffsetSec: 0,
    notes: 'Missing local raw backup.'
  }
];
