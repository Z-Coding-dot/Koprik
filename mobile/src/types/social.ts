export type CommunityUser = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  location: string;
  verified?: boolean;
};

export type FeedPost = {
  id: string;
  author: CommunityUser;
  image: string;
  photoRatio?: number;
  caption: string;
  place: string;
  time: string;
  likes: number;
  comments: number;
  audience?: 'Everyone' | 'Followers';
};

export type CommunityStory = {
  id: string;
  author: CommunityUser;
  image: string;
  caption: string;
  place: string;
  viewed: boolean;
};
