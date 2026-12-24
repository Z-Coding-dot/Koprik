import type { CommunityUser } from './social';

export const REEL_CAPTION_LIMIT = 500;

export type CommunityReel = {
  id: string;
  creator: CommunityUser;
  videoUri: string;
  thumbnailUri: string;
  caption: string;
  place?: string;
  hashtags: string[];
  durationMs: number;
  views: number;
  likes: number;
  comments: number;
  audioTitle: string;
};
