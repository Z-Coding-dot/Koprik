# Project: Koprik — Premium Social Networking App

Act as a senior React Native engineer, mobile UI/UX designer, design-system architect, and frontend developer.

Your task is to build **Koprik**, a polished, modern, premium social networking mobile application focused on the Uzbek community in Afghanistan.

This is a frontend-only project for now. Do not build a backend, connect a database, or implement real authentication APIs. Build a complete, interactive frontend using realistic mock data and local state.

The result must feel like a professionally designed, carefully crafted social application, not a generic AI-generated social media template.

---

# 1. Project Identity

**Application name:** Koprik

**English brand name:** Koprik

**Uzbek brand name:** کوپریک

**Target audience:** Uzbek-speaking communities in Afghanistan.

**Supported languages:**
- English (current implementation language).
- Uzbek (future implementation).

IMPORTANT:
- Build all current interfaces in English.
- Prepare the architecture for future Uzbek localization.
- Do not translate the interface into Uzbek yet.
- Keep all user-facing text centralized and localization-friendly.
- Account for future right-to-left considerations if the Uzbek script requires them.

The name Koprik should have a consistent brand presence throughout the application.

---

# 2. First Task: Inspect the Workspace

Before writing any code:

1. Inspect the entire existing workspace.
2. Identify all existing logos, icons, favicons, images, and other brand assets.
3. Locate the correct Koprik logo and application icon.
4. Inspect asset formats, dimensions, transparency, and quality.
5. Reuse the existing assets wherever appropriate.
6. Do not unnecessarily recreate, replace, recolor, or modify existing branding.
7. Do not delete existing project assets.

The workspace currently contains brand assets but does not contain an initialized application.

You must initialize the project from scratch while preserving all existing assets.

If the asset folder structure is unclear, inspect it before making assumptions.

---

# 3. Technology Stack

Use the following technologies:

### Core
- React Native
- Expo (latest stable SDK compatible with dependencies)
- TypeScript (strict mode)
- Expo Router

### Styling
- NativeWind (Tailwind CSS for React Native)
- A centralized design token system
- Reusable and composable UI components

### Animations and Gestures
- React Native Reanimated
- React Native Gesture Handler
- React Native Skia only when a genuinely custom visual effect requires it.

IMPORTANT:
Framer Motion is designed for web React, not React Native. Do not install or use Framer Motion in the native application. Use Reanimated to achieve comparable or better native animation quality.

### Additional libraries

Evaluate and install only compatible, necessary packages:

- @expo/vector-icons or Lucide React Native for icons.
- expo-image for optimized image rendering.
- expo-image-picker for selecting images.
- expo-haptics for tactile interactions.
- expo-linear-gradient for gradients.
- expo-blur for carefully selected visual effects.
- react-native-safe-area-context.
- react-native-screens.
- @gorhom/bottom-sheet for polished bottom sheets where appropriate.
- Zustand for lightweight application state.
- React Hook Form and Zod for form handling and validation.
- date-fns for date formatting.

Use compatible versions for the selected Expo SDK. Prefer Expo-compatible installation commands such as `npx expo install`.

### Important
Use NativeWind for Tailwind-style styling, not standard web Tailwind CSS.

Do not introduce unnecessary libraries or dependencies.

---

# 4. Design Inspiration and References

You MUST inspect these repositories before designing the application.

### Reference 1: Glisse
https://github.com/Z-Coding-dot/glisse

This project demonstrates Apple's Liquid Glass design language for the web.

Study its:
- Visual material treatment.
- Glass surfaces.
- Button appearance.
- Navigation treatments.
- Layering and depth.
- Component consistency.
- Attention to detail.

IMPORTANT: Glisse is a web React library. Do not directly import its web components into React Native. Recreate suitable visual ideas using native-compatible technologies.

Use glass effects selectively. Do not make the entire application transparent or blurry.

### Reference 2: Awesome Design Systems
https://github.com/alexpate/awesome-design-systems

Study this collection of established design systems.

Use it to research:
- Design consistency.
- Typography systems.
- Color systems.
- Component architecture.
- Spacing and sizing.
- Interaction patterns.
- Accessibility.
- Design documentation.

Do not blindly copy an existing design system. Create an original Koprik visual identity informed by the strongest design principles.

### Design philosophy

Koprik should feel:

- Premium.
- Modern.
- Minimal but expressive.
- Visually distinctive.
- Carefully balanced.
- Friendly and community-oriented.
- Fast and responsive.
- Designed specifically for mobile devices.

Avoid:
- Generic AI-generated layouts.
- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary borders and shadows.
- Random decorative elements.
- Oversized headings everywhere.
- Repetitive card layouts.
- Generic dashboard aesthetics.
- Unnecessary animations.
- Default-looking components.

Every screen must have a clear visual hierarchy and intentional design decisions.

---

# 5. Design System

Before building individual screens, establish a reusable Koprik design system.

Create centralized design tokens for:

- Primary colors.
- Secondary colors.
- Background colors.
- Surface colors.
- Text colors.
- Muted text.
- Border colors.
- Success, warning, and error states.
- Typography.
- Font sizes.
- Font weights.
- Spacing.
- Border radiuses.
- Shadows.
- Elevation.
- Animation durations.
- Animation easing.
- Component dimensions.

Inspect the existing logo and brand assets before deciding the primary brand palette.

Do not randomly select colors that conflict with the existing brand identity.

Typography should be modern, highly readable, and consistent.

If a custom font exists in the workspace, inspect it and consider using it.

Create reusable components such as:

- PrimaryButton
- SecondaryButton
- IconButton
- Avatar
- UserCard
- PostCard
- StoryItem
- SearchInput
- CustomTabBar
- BottomSheet
- Modal
- LoadingIndicator
- EmptyState
- ErrorState
- SectionHeader
- Divider
- VerifiedBadge
- FollowButton

Components must be reusable, typed, and consistent.

---

# 6. Application Architecture

Use a clean, scalable folder structure.

Suggested structure:

app/
  _layout.tsx
  index.tsx
  (onboarding)/
  (auth)/
  (tabs)/
    _layout.tsx
    index.tsx
    explore.tsx
    create.tsx
    notifications.tsx
    profile.tsx
  messages/
  user/
  post/

src/
  components/
    ui/
    navigation/
    feed/
    profile/
    stories/
    messages/
  features/
  hooks/
  constants/
  theme/
  store/
  types/
  data/
  utils/
  localization/
    en.ts
    index.ts
  assets/

This is a suggested structure. Adapt it when necessary, but keep responsibilities separated.

Use Expo Router correctly and avoid unnecessary navigation complexity.

---

# 7. Main Application Screens

Build a complete frontend experience with the following screens.

## A. Onboarding

Create a visually impressive introduction to Koprik.

Requirements:
- Use the existing Koprik branding.
- Introduce the application's purpose.
- Use polished typography and carefully selected imagery.
- Include smooth transitions.
- Provide clear Continue and Get Started actions.
- Include an option to skip onboarding.
- Keep the layout minimal and premium.

Do not make onboarding unnecessarily long.

## B. Authentication UI

Create frontend-only authentication screens:

- Welcome screen.
- Sign in.
- Create account.
- Forgot password.
- Verification code interface.

Requirements:
- Phone number and email input interfaces.
- Password visibility toggle.
- Form validation.
- Proper keyboard handling.
- Clear validation messages.
- Loading and success states.

No real authentication or API calls.

Use local mock interactions.

## C. Home Feed

This is one of the most important screens.

Create a beautiful, content-focused social feed.

Include:
- Custom top navigation.
- Koprik brand identity.
- User avatar.
- Notification shortcut.
- Story section.
- Feed posts.
- Author information.
- Post images.
- Like button.
- Comment button.
- Share button.
- Bookmark button.
- Post timestamps.
- Follow actions.
- Pull-to-refresh interaction.

Create realistic mock posts from fictional Uzbek community members in Afghanistan.

The feed should feel alive and populated.

Do not fill every available space with cards. Give content enough breathing room.

## D. Stories

Create a polished stories experience.

Include:
- Horizontal story list.
- User avatars.
- Unseen story indicators.
- Add-story interaction.
- Full-screen story viewer.
- Story progress indicators.
- Tap-to-advance and tap-to-return interactions.
- Close interaction.
- Smooth transitions.

Use mock story content and images.

## E. Explore

Create an attractive discovery screen.

Include:
- Search interface.
- Trending posts.
- Popular users.
- Suggested accounts.
- Topic discovery.
- Image-based discovery grid.
- Search results UI.

Use fictional content relevant to the target community.

## F. Create Post

Create a complete frontend post creation experience.

Include:
- Image selection using Expo Image Picker.
- Image preview.
- Caption input.
- Location selection UI.
- Audience selection UI.
- Post submission interaction.
- Validation.
- Loading and success feedback.

The submitted post should appear in the local feed state.

Do not upload images to a server.

## G. Notifications

Create a dedicated notifications screen.

Include:
- Likes.
- Comments.
- New followers.
- Mentions.
- Story interactions.
- Notification timestamps.
- Read and unread states.

Use realistic mock notifications.

## H. Profile

Create a complete user profile screen.

Include:
- Profile image.
- Cover image.
- Display name.
- Username.
- Bio.
- Location.
- Followers count.
- Following count.
- Posts count.
- Edit profile action.
- Follow/unfollow interaction when viewing another user.
- Profile tabs.
- Photo grid.
- Saved posts UI.
- Settings shortcut.

Make the profile visually distinctive and polished.

## I. Messages UI

Create a frontend messaging experience.

Include:
- Conversations list.
- Search conversations.
- User avatars.
- Last message preview.
- Message timestamps.
- Unread indicators.
- Chat screen.
- Incoming and outgoing message bubbles.
- Message input.
- Send interaction.
- Keyboard-aware layout.

Messages should work locally using mock data and local state.

No backend or real-time messaging.

## J. Settings

Include:
- Edit profile.
- Account settings.
- Privacy settings.
- Notification preferences.
- Appearance.
- Language selection UI.
- About Koprik.
- Log out confirmation.

English should be the only active language for now.

Prepare the language architecture for future Uzbek localization without pretending Uzbek translation is complete.

---

# 8. Navigation

Implement a polished custom bottom tab navigation.

Main tabs:

1. Home
2. Explore
3. Create
4. Notifications
5. Profile

Messages should be accessible through an appropriate icon in the main navigation/header.

Requirements:
- Smooth active-state transitions.
- Consistent icon sizing.
- Proper safe-area handling.
- Carefully designed selected and unselected states.
- Appropriate haptic feedback.
- No awkward navigation jumps.

Use native-compatible navigation patterns.

---

# 9. Animation and Interaction Quality

Animations are an important part of Koprik's experience.

Use React Native Reanimated for:

- Screen transitions.
- Tab selection.
- Button press feedback.
- Like animations.
- Story transitions.
- Bottom sheets.
- Modal appearances.
- Post interactions.
- Image transitions.
- Loading indicators.
- Micro-interactions.

Use Gesture Handler for:
- Swipe gestures.
- Story navigation.
- Interactive bottom sheets.
- Other appropriate touch interactions.

Animation principles:

- Keep animations smooth and natural.
- Prefer spring-based motion where appropriate.
- Avoid excessive movement.
- Respect reduced-motion accessibility preferences.
- Avoid unnecessary animations on every element.
- Maintain good performance on mid-range Android devices.

Animations should enhance usability, not slow it down.

---

# 10. Mock Data and Frontend Functionality

Since this is a frontend-only phase, build a realistic local data layer.

Create typed mock data for:

- Users.
- Posts.
- Stories.
- Comments.
- Notifications.
- Conversations.
- Messages.
- Suggested accounts.
- Explore content.

All data must have proper TypeScript types.

Use Zustand or appropriate local React state for shared interactions.

Implement functional interactions:

- Like/unlike posts.
- Follow/unfollow users.
- Bookmark/unbookmark posts.
- Add comments locally.
- Create posts locally.
- Send messages locally.
- Mark notifications as read.
- Edit profile locally.
- Update settings locally.
- Search mock users and posts.

State should update immediately and consistently throughout the application.

Do not create buttons that look functional but do nothing.

Do not use fake API calls or hardcoded delays to pretend that a backend exists.

Clearly separate mock data from application logic so a real backend can be integrated later.

---

# 11. Images and Content

Use high-quality, appropriate images.

Prioritize:
1. Existing workspace assets.
2. Appropriate local placeholder assets.
3. Properly sourced images when external imagery is available.

Use realistic fictional user profiles and social content.

Content should reflect the intended Uzbek community in Afghanistan respectfully.

Avoid stereotypical or unrelated imagery.

Use proper image aspect ratios, cropping, and optimized rendering.

Avoid using the same image repeatedly across the feed.

Provide fallback images when assets are unavailable.

---

# 12. Responsive Design and Accessibility

The application must work properly on:

- Different iPhone screen sizes.
- Android phones.
- Small screens.
- Large screens.

Requirements:
- Safe areas.
- Keyboard avoidance.
- Scroll behavior.
- Touch target sizes.
- Readable typography.
- Dynamic content heights.
- Proper modal positioning.
- Accessibility labels.
- Color contrast.
- Appropriate loading and empty states.

Do not assume a single screen size.

Test the application on an actual iPhone using Expo Go when possible.

---

# 13. Code Quality

Strict requirements:

- TypeScript strict mode.
- No unnecessary `any`.
- Reusable components.
- Clean architecture.
- Consistent naming conventions.
- No duplicated UI logic.
- No giant screen components.
- No unnecessary dependencies.
- No unused imports.
- No avoidable console errors.
- No broken navigation.
- No missing assets.
- No placeholder buttons without interactions.

Use ESLint and Prettier.

Ensure all important components have clear responsibilities.

Keep code maintainable and ready for future backend integration.

---

# 14. Development and Execution Instructions

You are responsible for initializing the application from zero.

Follow this sequence:

PHASE 1 — Workspace inspection
- Inspect existing workspace and assets.
- Identify existing project files.
- Preserve branding assets.
- Determine the best project structure.

PHASE 2 — Project initialization
- Initialize Expo with TypeScript.
- Configure Expo Router.
- Configure NativeWind correctly for the chosen Expo SDK.
- Configure Reanimated and Gesture Handler.
- Install necessary dependencies.
- Configure TypeScript, ESLint, and Prettier.
- Verify the project starts successfully.

PHASE 3 — Design system
- Establish design tokens.
- Configure typography.
- Establish reusable UI primitives.
- Create a consistent component library.
- Document important design decisions.

PHASE 4 — Core UI development
- Build onboarding.
- Build authentication screens.
- Build navigation.
- Build Home Feed.
- Build Stories.
- Build Explore.
- Build Create Post.
- Build Notifications.
- Build Profile.
- Build Messages.
- Build Settings.

PHASE 5 — Interactions
- Implement local state.
- Connect mock data.
- Implement all relevant interactions.
- Add animations and gestures.
- Implement validation and feedback.

PHASE 6 — Testing and refinement
- Run TypeScript checks.
- Run ESLint.
- Verify Expo bundling.
- Fix runtime errors.
- Inspect screens on an actual device.
- Refine spacing, typography, animations, and visual consistency.

Do not stop after generating a project structure or a few placeholder screens.

The actual UI must be implemented.

---

# 15. Final Quality Standard

The final result should resemble a professionally designed social networking product built by an experienced mobile product team.

Prioritize:

1. Outstanding visual design.
2. Excellent user experience.
3. Consistent design language.
4. Smooth native animations.
5. Fully functional frontend interactions.
6. Maintainable architecture.
7. Performance.
8. Accessibility.

Do not sacrifice usability for visual effects.

Do not sacrifice performance for animations.

Do not create a generic Instagram clone.

Koprik needs its own visual identity and personality.

---

# 16. Final Deliverables

At the end of the implementation:

1. A fully initialized Expo React Native application.
2. A working TypeScript codebase.
3. A reusable Koprik design system.
4. All requested frontend screens.
5. Functional local mock interactions.
6. Smooth native animations.
7. Proper navigation.
8. Reusable components.
9. Centralized mock data.
10. English localization architecture ready for future Uzbek translation.
11. Updated README containing installation and development instructions.

Provide a concise completion report explaining:
- What was implemented.
- Which libraries were installed.
- The final folder structure.
- How to start the application.
- Which features are functional.
- Which features still require a backend.
- Any remaining issues.

IMPORTANT FINAL INSTRUCTION:

Start by inspecting the workspace and its existing assets. Then initialize and build the actual application.

Make sensible engineering and design decisions independently. Do not repeatedly ask for permission for ordinary implementation decisions.

If a genuine blocker occurs, explain it clearly rather than silently replacing the intended functionality with a placeholder.

The goal is not merely to generate code. The goal is to build Koprik into a beautiful, coherent, interactive mobile frontend that is ready for its next development phase.