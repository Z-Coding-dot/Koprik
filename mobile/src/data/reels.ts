import { communityUsers } from './feed';
import type { CommunityReel } from '../types/reel';

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=82`;

// Sample footage from Pexels. Keep IDs stable for saved likes and comments.
export const initialReels: CommunityReel[] = [
  {
    id: 'r1',
    creator: communityUsers[0],
    videoUri: 'https://videos.pexels.com/video-files/15708463/15708463-hd_1920_1080_24fps.mp4',
    thumbnailUri: photo('photo-1500530855697-b586d89ba3ee'),
    caption:
      'We left the city before sunrise with a thermos of green tea and a bag of warm bread. My sister promised me the best view was just around the next bend. She said that four times.\n\nBy the time we reached the ridge, the clouds had swallowed the valley. Then a little patch of sunlight appeared on the far slope. We watched it cross the ridge.\n\nI almost put my phone away before this part. Where would you take a friend for an early morning walk?\n\n#Balkh #MorningLight',
    hashtags: ['Balkh', 'MorningLight'],
    durationMs: 23815,
    views: 12800,
    likes: 924,
    comments: 34,
    audioTitle: 'Original audio · Aziza Rahimi',
  },
  {
    id: 'r2',
    creator: communityUsers[1],
    videoUri: 'https://videos.pexels.com/video-files/10178127/10178127-hd_1920_1080_30fps.mp4',
    thumbnailUri: photo('photo-1470770841072-f978cf4d019e'),
    caption: 'Taking the scenic way home through the valley.',
    hashtags: ['Afghanistan', 'OnTheWay'],
    durationMs: 9142,
    views: 8400,
    likes: 608,
    comments: 19,
    audioTitle: 'Original audio · Farid Akbari',
  },
  {
    id: 'r3',
    creator: communityUsers[2],
    videoUri: 'https://videos.pexels.com/video-files/855431/855431-hd_1280_720_24fps.mp4',
    thumbnailUri: photo('photo-1511988617509-a57c8a288659'),
    caption: 'A little celebration with the people who make every gathering warm.',
    hashtags: ['Community', 'Together'],
    durationMs: 133353,
    views: 6200,
    likes: 417,
    comments: 12,
    audioTitle: 'Original audio · Malika Noor',
  },
];
