import type { CommunityUser, FeedPost } from '../types/social';

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const currentUser: CommunityUser = {
  id: 'you',
  name: 'Dilnoza',
  handle: 'dilnoza.k',
  location: 'Mazar-i-Sharif',
  avatar: photo('photo-1534528741775-53994a69daeb', 160),
};

export const communityUsers: CommunityUser[] = [
  {
    id: '1',
    name: 'Aziza Rahimi',
    handle: 'aziza.rahimi',
    location: 'Mazar-i-Sharif',
    verified: true,
    avatar: photo('photo-1531123897727-8f129e1688ce', 160),
  },
  {
    id: '2',
    name: 'Farid Akbari',
    handle: 'farid.akbari',
    location: 'Kabul',
    avatar: photo('photo-1500648767791-00dcc994a43e', 160),
  },
  {
    id: '3',
    name: 'Malika Noor',
    handle: 'malika.noor',
    location: 'Sheberghan',
    avatar: photo('photo-1524504388940-b1c1722653e1', 160),
  },
  {
    id: '4',
    name: 'Otabek Karim',
    handle: 'otabek.k',
    location: 'Andkhoy',
    avatar: photo('photo-1506794778202-cad84cf45f1d', 160),
  },
  {
    id: '5',
    name: 'Madina S.',
    handle: 'madina.s',
    location: 'Mazar-i-Sharif',
    avatar: photo('photo-1534528741775-53994a69daeb', 160),
  },
];

export const initialPosts: FeedPost[] = [
  {
    id: 'p1',
    author: communityUsers[0],
    image: photo('photo-1500530855697-b586d89ba3ee'),
    caption: `My father packed six tea glasses for five people this morning. When I asked who else was coming, he said, "We will find somebody."

We left home while the streetlights were still on. My little brother slept the whole way with his cheek against the window, then woke up just as we reached the hills and announced that he had been watching the sunrise. Nobody challenged him.

There is a bend in the road in Balkh where we used to stop every spring. I remembered a huge tree, a little stream, and a flat rock big enough for all of us to sit on. The tree is still huge. The rock barely fits two of us now.

We spread a blanket on the grass and took turns holding down the corners until my mother put the bread basket on one end and handed me the other. She had brought warm naan wrapped in the same blue cloth I remember from school mornings. Even after all these years I can tell which piece she is saving for me. It is always the crispy one.

Halfway through breakfast a man came up the path pushing a bicycle with a flat tire. My father waved him over and handed him the sixth glass. He sat with us for nearly an hour. It turned out he had taught my uncle mathematics thirty years ago and still remembered exactly where he sat in class.

I took this picture just before we packed up. Everyone was behind me arguing about the quickest way home, and for a few seconds I could hear my father laughing louder than all of them. I wish a photo could keep that sound.

On the drive back I asked him what he would have done if nobody had come along. He looked at me in the mirror and said, "You usually break one."

Does your family have a place you keep going back to? I would love to hear what you remember about it.`,
    place: 'Balkh Province',
    time: '2 hours ago',
    likes: 248,
    comments: 18,
  },
  {
    id: 'p2',
    author: communityUsers[1],
    image: photo('photo-1511988617509-a57c8a288659'),
    caption:
      'The best evenings are the ones that bring everyone around the table. What is your favorite family recipe?',
    place: 'Kabul',
    time: '5 hours ago',
    likes: 96,
    comments: 12,
  },
  {
    id: 'p3',
    author: communityUsers[2],
    image: photo('photo-1470770841072-f978cf4d019e'),
    caption:
      'Taking the long way home today. There is always something beautiful you have not noticed yet.',
    place: 'Samangan',
    time: 'Yesterday',
    likes: 173,
    comments: 9,
  },
];
