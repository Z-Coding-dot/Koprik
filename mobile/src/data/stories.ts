import type { CommunityStory } from '../types/social';
import { communityUsers, initialPosts } from './feed';

export const initialStories: CommunityStory[] = communityUsers.slice(0, 4).map((author, index) => ({
  id: author.id,
  author,
  image: initialPosts[index % initialPosts.length].image,
  caption: [
    'A little pause in the middle of a busy day.',
    'Tea, good company, and a reason to smile.',
    'The evening light always finds its way home.',
    'Making something by hand, one quiet moment at a time.',
  ][index],
  place: author.location,
  viewed: index === 2,
}));
