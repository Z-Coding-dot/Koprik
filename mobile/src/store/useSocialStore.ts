import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { communityUsers, currentUser, initialPosts } from '../data/feed';
import type { CommunityStory, CommunityUser, FeedPost } from '../types/social';
import { initialStories } from '../data/stories';
import { initialReels } from '../data/reels';
import type { CommunityReel } from '../types/reel';

export type SocialNotification = {
  id: string;
  kind: 'like' | 'follow' | 'comment' | 'mention' | 'story';
  user: CommunityUser;
  detail: string;
  time: string;
  read: boolean;
  postId?: string;
};

export type ChatMessage = { id: string; text: string; mine: boolean; time: string; image?: string };
export type SocialPreferences = {
  pushNotifications: boolean;
  emailUpdates: boolean;
  appearance: 'system' | 'light' | 'dark';
  privateAccount: boolean;
  showActivity: boolean;
  allowMentions: boolean;
  messageRequests: boolean;
};

export const mockNotifications: SocialNotification[] = [
  {
    id: 'n1',
    kind: 'like',
    user: communityUsers[0],
    detail: 'liked your photo',
    postId: 'p1',
    time: '12m',
    read: false,
  },
  {
    id: 'n2',
    kind: 'follow',
    user: communityUsers[1],
    detail: 'started following you',
    time: '1h',
    read: false,
  },
  {
    id: 'n3',
    kind: 'comment',
    user: communityUsers[2],
    detail: 'commented: “This looks so peaceful!”',
    time: '3h',
    read: true,
  },
  {
    id: 'n4',
    kind: 'mention',
    user: communityUsers[3],
    detail: 'mentioned you in a post',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n5',
    kind: 'story',
    user: communityUsers[4],
    detail: 'shared a new story',
    time: 'Yesterday',
    read: true,
  },
];

type SocialState = {
  posts: FeedPost[];
  stories: CommunityStory[];
  reels: CommunityReel[];
  dismissedReelIds: string[];
  likedStoryIds: string[];
  toggleStoryLike: (id: string) => void;
  repostedReelIds: string[];
  likedCommentIds: string[];
  interestedPostIds: string[];
  hiddenPostIds: string[];
  reportedPostIds: string[];
  toggleRepost: (id: string) => void;
  toggleCommentLike: (key: string) => void;
  editPost: (id: string, caption: string) => void;
  deletePost: (id: string) => void;
  setPostInterest: (id: string, interest: 'more' | 'less' | 'clear') => void;
  reportPost: (id: string) => void;
  likedReelIds: string[];
  savedReelIds: string[];
  reelComments: Record<string, string[]>;
  reportedReelIds: string[];
  likedIds: string[];
  savedIds: string[];
  followedIds: string[];
  comments: Record<string, string[]>;
  addedCommentCounts: Record<string, number>;
  addedReelCommentCounts: Record<string, number>;
  notifications: SocialNotification[];
  messages: Record<string, ChatMessage[]>;
  unreadMessages: Record<string, number>;
  displayName: string;
  username: string;
  bio: string;
  avatarUri: string;
  preferences: SocialPreferences;
  hasOnboarded: boolean;
  isGuest: boolean;
  isAuthenticated: boolean;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  toggleFollow: (id: string) => void;
  addComment: (postId: string, message: string) => void;
  addReelComment: (reelId: string, message: string) => void;
  toggleReelLike: (id: string) => void;
  toggleReelSave: (id: string) => void;
  editReel: (id: string, caption: string) => void;
  dismissReel: (id: string) => void;
  reportReel: (id: string) => void;
  addReel: (
    videoUri: string,
    thumbnailUri: string,
    caption: string,
    durationMs: number,
    place?: string,
  ) => void;
  addPost: (
    caption: string,
    image?: string,
    place?: string,
    audience?: 'Everyone' | 'Followers',
    photoRatio?: number,
  ) => void;
  addStory: (image: string, caption: string) => void;
  markStoryViewed: (id: string) => void;
  markNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  editProfile: (displayName: string, bio: string, username?: string) => void;
  setAvatar: (uri: string) => void;
  setPreference: (key: keyof SocialPreferences, value: boolean) => void;
  setAppearance: (value: SocialPreferences['appearance']) => void;
  sendMessage: (userId: string, message: string) => void;
  sendPhotoMessage: (userId: string, image: string) => void;
  markMessagesRead: (userId: string) => void;
  setOnboarded: () => void;
  setGuest: () => void;
  setAuthenticated: () => void;
  signOut: () => void;
};

export const useSocialStore = create<SocialState>()(
  persist(
    (set) => ({
      posts: initialPosts,
      stories: initialStories,
      reels: initialReels,
      dismissedReelIds: [],
      likedStoryIds: [],
      repostedReelIds: [],
      likedCommentIds: [],
      interestedPostIds: [],
      hiddenPostIds: [],
      reportedPostIds: [],
      likedReelIds: [],
      savedReelIds: [],
      reelComments: { r1: ['Such a beautiful morning!'], r2: ['This road is lovely.'] },
      reportedReelIds: [],
      likedIds: [],
      savedIds: [],
      followedIds: ['3'],
      comments: {
        p1: ['The morning light is beautiful.', 'This makes me miss Balkh.'],
        p2: ['Family recipes are the best.'],
      },
      addedCommentCounts: {},
      addedReelCommentCounts: {},
      notifications: mockNotifications,
      messages: {
        '1': [
          {
            id: 'm1',
            text: 'Are you coming to the gathering this weekend?',
            mine: false,
            time: '10:42',
          },
          { id: 'm2', text: 'I think so! I’ll let you know tonight.', mine: true, time: '10:48' },
        ],
        '2': [{ id: 'm3', text: 'Thanks for sharing that photo.', mine: false, time: 'Yesterday' }],
      },
      unreadMessages: { '1': 2 },
      displayName: currentUser.name,
      username: currentUser.handle,
      bio: 'Finding the little things that make a place feel like home. 🌿',
      avatarUri: currentUser.avatar,
      preferences: {
        pushNotifications: true,
        emailUpdates: false,
        appearance: 'system',
        privateAccount: false,
        showActivity: true,
        allowMentions: true,
        messageRequests: true,
      },
      hasOnboarded: false,
      isGuest: false,
      isAuthenticated: false,
      toggleRepost: (id) =>
        set(({ repostedReelIds: ids }) => ({
          repostedReelIds: ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids],
        })),
      toggleCommentLike: (key) =>
        set(({ likedCommentIds: ids }) => ({
          likedCommentIds: ids.includes(key) ? ids.filter((x) => x !== key) : [...ids, key],
        })),
      editPost: (id, caption) =>
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === id && p.author.id === 'you' && caption.trim()
              ? { ...p, caption: caption.trim() }
              : p,
          ),
        })),
      deletePost: (id) =>
        set((state) => {
          if (!state.posts.some((p) => p.id === id && p.author.id === 'you')) return state;
          const comments = { ...state.comments };
          delete comments[id];
          const counts = { ...state.addedCommentCounts };
          delete counts[id];
          return {
            posts: state.posts.filter((p) => p.id !== id),
            comments,
            addedCommentCounts: counts,
            likedIds: state.likedIds.filter((x) => x !== id),
            savedIds: state.savedIds.filter((x) => x !== id),
            likedCommentIds: state.likedCommentIds.filter((x) => !x.startsWith('post:' + id + ':')),
          };
        }),
      setPostInterest: (id, interest) =>
        set((state) => ({
          interestedPostIds: [
            ...(interest === 'more' ? [id] : []),
            ...state.interestedPostIds.filter((x) => x !== id),
          ],
          hiddenPostIds: [
            ...(interest === 'less' ? [id] : []),
            ...state.hiddenPostIds.filter((x) => x !== id),
          ],
        })),
      reportPost: (id) =>
        set((state) => ({ reportedPostIds: [...new Set([...state.reportedPostIds, id])] })),
      toggleLike: (id) =>
        set((state) => ({
          likedIds: state.likedIds.includes(id)
            ? state.likedIds.filter((item) => item !== id)
            : [...state.likedIds, id],
        })),
      toggleSave: (id) =>
        set((state) => ({
          savedIds: state.savedIds.includes(id)
            ? state.savedIds.filter((item) => item !== id)
            : [...state.savedIds, id],
        })),
      toggleFollow: (id) =>
        set((state) => ({
          followedIds: state.followedIds.includes(id)
            ? state.followedIds.filter((item) => item !== id)
            : [...state.followedIds, id],
        })),
      addComment: (postId, message) =>
        set((state) => ({
          comments: { ...state.comments, [postId]: [...(state.comments[postId] ?? []), message] },
          addedCommentCounts: {
            ...state.addedCommentCounts,
            [postId]: (state.addedCommentCounts[postId] ?? 0) + 1,
          },
        })),
      addReelComment: (reelId, message) =>
        set((state) => ({
          reelComments: {
            ...state.reelComments,
            [reelId]: [...(state.reelComments[reelId] ?? []), message],
          },
          addedReelCommentCounts: {
            ...state.addedReelCommentCounts,
            [reelId]: (state.addedReelCommentCounts[reelId] ?? 0) + 1,
          },
        })),
      toggleStoryLike: (id) =>
        set(({ likedStoryIds: ids }) => ({
          likedStoryIds: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
        })),
      toggleReelLike: (id) =>
        set((state) => ({
          likedReelIds: state.likedReelIds.includes(id)
            ? state.likedReelIds.filter((item) => item !== id)
            : [...state.likedReelIds, id],
        })),
      toggleReelSave: (id) =>
        set((state) => ({
          savedReelIds: state.savedReelIds.includes(id)
            ? state.savedReelIds.filter((item) => item !== id)
            : [...state.savedReelIds, id],
        })),
      editReel: (id, caption) =>
        set((state) => ({
          reels: state.reels.map((item) =>
            item.id === id && item.creator.id === 'you'
              ? { ...item, caption: caption.trim() }
              : item,
          ),
        })),
      dismissReel: (id) =>
        set((state) => ({
          reels: state.reels.filter((item) => item.id !== id),
          dismissedReelIds: initialReels.some((sample) => sample.id === id)
            ? [...new Set([...state.dismissedReelIds, id])]
            : state.dismissedReelIds,
        })),
      reportReel: (id) =>
        set((state) => ({ reportedReelIds: [...new Set([...state.reportedReelIds, id])] })),
      addReel: (videoUri, thumbnailUri, caption, durationMs, place) => {
        if (
          !videoUri.trim() ||
          !thumbnailUri.trim() ||
          !Number.isFinite(durationMs) ||
          durationMs <= 0 ||
          durationMs > 100000
        )
          return;
        set((state) => ({
          reels: [
            {
              id: `reel-${Date.now()}`,
              creator: {
                ...currentUser,
                name: state.displayName,
                handle: state.username,
                avatar: state.avatarUri,
              },
              videoUri,
              thumbnailUri,
              caption,
              place,
              hashtags: [],
              durationMs,
              views: 0,
              likes: 0,
              comments: 0,
              audioTitle: `Original audio · ${state.displayName}`,
            },
            ...state.reels,
          ],
        }));
      },
      addPost: (caption, image, place = 'Mazar-i-Sharif', audience = 'Everyone', photoRatio) =>
        set((state) => ({
          posts: [
            {
              id: `local-${Date.now()}`,
              author: {
                ...currentUser,
                name: state.displayName,
                handle: state.username,
                avatar: state.avatarUri,
              },
              image: image ?? initialPosts[0].image,
              caption,
              place,
              audience,
              photoRatio,
              time: 'just now',
              likes: 0,
              comments: 0,
            },
            ...state.posts,
          ],
        })),
      addStory: (image, caption) =>
        set((state) => ({
          stories: [
            {
              id: 'you',
              author: {
                ...currentUser,
                name: state.displayName,
                handle: state.username,
                avatar: state.avatarUri,
              },
              image,
              caption,
              place: currentUser.location,
              viewed: false,
            },
            ...state.stories.filter((story) => story.id !== 'you'),
          ],
        })),
      markStoryViewed: (id) =>
        set((state) => {
          const target = state.stories.find((story) => story.id === id);
          if (!target || target.viewed) return state;
          return {
            stories: state.stories.map((story) =>
              story.id === id ? { ...story, viewed: true } : story,
            ),
          };
        }),
      markNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((notification) => ({
            ...notification,
            read: true,
          })),
        })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, read: true } : notification,
          ),
        })),
      editProfile: (displayName, bio, username) =>
        set((state) => ({ displayName, bio, username: username ?? state.username })),
      setAvatar: (avatarUri) => set({ avatarUri }),
      setPreference: (key, value) =>
        set((state) => ({ preferences: { ...state.preferences, [key]: value } })),
      setAppearance: (appearance) =>
        set((state) => ({ preferences: { ...state.preferences, appearance } })),
      sendMessage: (userId, text) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [userId]: [
              ...(state.messages[userId] ?? []),
              {
                id: `message-${Date.now()}`,
                text,
                mine: true,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ],
          },
        })),
      sendPhotoMessage: (userId, image) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [userId]: [
              ...(state.messages[userId] ?? []),
              {
                id: `photo-${Date.now()}`,
                text: 'Photo',
                image,
                mine: true,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ],
          },
        })),
      markMessagesRead: (userId) =>
        set((state) => ({ unreadMessages: { ...state.unreadMessages, [userId]: 0 } })),
      setOnboarded: () => set({ hasOnboarded: true }),
      setGuest: () => set({ hasOnboarded: true, isGuest: true, isAuthenticated: false }),
      setAuthenticated: () => set({ hasOnboarded: true, isGuest: false, isAuthenticated: true }),
      signOut: () => set({ isGuest: false, isAuthenticated: false }),
    }),
    {
      name: 'koprik-local-state',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) =>
        ({
          posts: state.posts,
          stories: state.stories,
          reels: state.reels,
          dismissedReelIds: state.dismissedReelIds,
          likedStoryIds: state.likedStoryIds,
          repostedReelIds: state.repostedReelIds,
          likedCommentIds: state.likedCommentIds,
          interestedPostIds: state.interestedPostIds,
          hiddenPostIds: state.hiddenPostIds,
          reportedPostIds: state.reportedPostIds,
          likedReelIds: state.likedReelIds,
          savedReelIds: state.savedReelIds,
          reelComments: state.reelComments,
          reportedReelIds: state.reportedReelIds,
          likedIds: state.likedIds,
          savedIds: state.savedIds,
          followedIds: state.followedIds,
          comments: state.comments,
          addedCommentCounts: state.addedCommentCounts,
          addedReelCommentCounts: state.addedReelCommentCounts,
          notifications: state.notifications,
          messages: state.messages,
          unreadMessages: state.unreadMessages,
          displayName: state.displayName,
          username: state.username,
          bio: state.bio,
          avatarUri: state.avatarUri,
          preferences: state.preferences,
          hasOnboarded: state.hasOnboarded,
          isGuest: state.isGuest,
          isAuthenticated: state.isAuthenticated,
        }) as SocialState,
      merge: (persistedState, currentState) => {
        // A first launch has no stored snapshot to merge.
        if (persistedState == null) return currentState;
        const persisted = persistedState as Partial<SocialState> & {
          preferences?: Partial<SocialPreferences> & { darkAppearance?: boolean };
        };
        const saved = Array.isArray(persisted.reels) ? persisted.reels : currentState.reels;
        const sampleIds = new Set(initialReels.map((item) => item.id));
        const present = new Set(saved.map((item) => item.id));
        // Older snapshots did not distinguish missing samples from dismissed ones.
        // Repair the single-r1 feed, preserving other legacy selections and reports.
        const onlyFirst = present.has('r1') && !present.has('r2') && !present.has('r3');
        const dismissedReelIds =
          persisted.dismissedReelIds ??
          [...sampleIds].filter(
            (id) => !present.has(id) && (!onlyFirst || persisted.reportedReelIds?.includes(id)),
          );
        const missing = initialReels.filter(
          (item) => !present.has(item.id) && !dismissedReelIds.includes(item.id),
        );
        const appearance =
          persisted.preferences?.appearance ??
          (persisted.preferences?.darkAppearance ? 'dark' : 'system');
        return {
          ...currentState,
          ...persisted,
          posts: (Array.isArray(persisted.posts) ? persisted.posts : currentState.posts).map(
            (post) =>
              post.id === 'p1' && post.author.id !== 'you'
                ? {
                    ...post,
                    caption:
                      initialPosts.find((sample) => sample.id === post.id)?.caption ?? post.caption,
                  }
                : post,
          ),
          dismissedReelIds,
          reels: [...saved, ...missing].map((savedReel) => {
            const sample = initialReels.find((item) => item.id === savedReel.id);
            const reel =
              sample && savedReel.id === 'r1' && savedReel.creator.id !== 'you'
                ? { ...savedReel, caption: sample.caption }
                : savedReel;
            const oldBucket = 'https://storage.googleapis.com/gtv-videos-bucket/sample/';
            if (!reel.videoUri?.startsWith(oldBucket)) return reel;
            return sample
              ? { ...reel, videoUri: sample.videoUri, durationMs: sample.durationMs }
              : reel;
          }),
          preferences: { ...currentState.preferences, ...persisted.preferences, appearance },
        };
      },
    },
  ),
);
