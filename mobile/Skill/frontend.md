# PROJECT: SILM — Complete Rebranding, Frontend Improvement & Functionality Audit

Act as a senior React Native engineer, mobile UI/UX designer, frontend architect, animation specialist, and QA engineer.

Your task is to review, improve, and complete the existing SILM mobile application.

SILM is a premium social networking application focused on the Uzbek community in Afghanistan.

**This is an existing application that is already substantially developed. Your job is NOT to rebuild it from scratch.**

Preserve the existing architecture, working features, components, and functionality wherever reasonable. Identify problems, fix incomplete implementations, improve the design, and make every visible interactive element functional.

The application must feel like a professionally developed social networking product, not a generic AI-generated interface.

---

# 1. PROJECT IDENTITY AND BRANDING

Application name: SILM

Arabic/Uzbek-script brand name: سلم

Tagline:

**A World at Peace, People Connected.**

Primary logo: A single stylized letter S.

Brand color: Green, based on the supplied logo.

Target audience: Uzbek community in Afghanistan.

Current interface language: English.

Future language support: Uzbek.

## Mandatory branding changes

The new logo and branding assets are located at:

`mobile/app/assets/images/logo`

First, inspect this directory and identify the correct logo variants, transparent assets, application icon, and other branding files.

The old Koprik branding has been replaced.

Perform a complete branding audit throughout the project.

Requirements:

1. Replace all remaining Koprik references with SILM where appropriate.
2. Replace all obsolete logos with the new supplied SILM logo.
3. Update the application icon.
4. Update splash screen assets.
5. Update authentication branding.
6. Update onboarding branding.
7. Update navigation and header branding.
8. Update settings and About screens.
9. Update application metadata and configuration.
10. Update README and documentation.
11. Remove references to obsolete logo files.
12. Preserve the actual supplied branding assets without recreating or approximating them.

Do not delete any new branding assets.

### Important: Logo transparency

There is a specific visual bug with the logo.

**The logo currently displays an unwanted white background on white screens. Fix this completely.**

Requirements:

- Inspect the actual logo file and its format.
- Prefer the transparent logo asset when available.
- Use the correct light and dark logo variants where provided.
- Do not render a white rectangle behind a logo on a white screen.
- Do not apply incorrect background colors to transparent images.
- Preserve the original logo proportions.
- Check the logo on white, dark, and colored surfaces.
- Ensure the logo looks correct in onboarding, login, signup, headers, splash screens, and other relevant locations.

Do not try to solve a transparency problem by simply changing the surrounding screen color.

### Brand color system

Extract the actual green color from the new logo.

Update the centralized design tokens.

Maintain a balanced palette with:

- Primary green.
- Secondary colors.
- Light and dark backgrounds.
- Surface colors.
- Primary and secondary text.
- Borders.
- Success, warning, and error states.

Do not make every button and component green.

---

# 2. TECHNOLOGY AND ARCHITECTURE

Inspect the existing dependencies and architecture before installing or changing packages.

Preserve compatible existing libraries.

Preferred stack:

- React Native.
- Expo.
- TypeScript.
- Expo Router.
- NativeWind.
- React Native Reanimated.
- React Native Gesture Handler.
- Zustand where shared state is appropriate.
- expo-image.
- expo-image-picker.
- expo-video.
- expo-haptics.
- React Hook Form.
- Zod.

Use Expo-compatible package versions.

Important:

- Do not introduce Framer Motion into React Native.
- Use Reanimated for native animations.
- Use NativeWind rather than web Tailwind CSS.
- Avoid unnecessary dependencies.
- Do not replace working libraries without a technical reason.

Keep the codebase maintainable and ready for future backend integration.

---

# 3. APPLICATION STARTUP AND BRAND ANIMATION

Improve the startup experience.

When SILM launches, show a polished brand introduction:

1. Display the supplied S logo.
2. Introduce it with a subtle scaling and opacity animation.
3. Reveal the SILM name.
4. Display the tagline: A World at Peace, People Connected.
5. Transition smoothly into the appropriate application screen.

Requirements:

- Use the real logo.
- No white background around the logo.
- Smooth native animation.
- Respect system splash screen behavior.
- Avoid unnecessary startup delays.
- Do not replay the animation every time the app returns from background.
- Keep the animation approximately 1.5–2.5 seconds when appropriate.

---

# 4. LOGIN AND SIGNUP REDESIGN

Completely review and improve the authentication experience.

The first authentication screen should feel premium, welcoming, and simple.

### Welcome screen

Include:

- SILM logo.
- SILM brand name.
- Tagline.
- A short introduction.
- Continue with Google.
- Continue with Apple.
- Continue with Email.
- Sign Up.
- Log In.

Google and Apple must receive visual priority.

Use recognizable official provider branding and appropriate button guidelines.

### Google and Apple

Implement working frontend entry points with:

- Loading states.
- Error states.
- Proper navigation.
- Mock development behavior where real credentials are unavailable.

Never pretend that a real account has been authenticated.

Prepare the architecture for future OAuth integration.

### Email sign-in

Include:

- Email.
- Password.
- Password visibility.
- Validation.
- Forgot password.
- Loading state.
- Clear error messages.

### Signup

Include:

- Full name.
- Username.
- Email.
- Password.
- Password visibility.
- Password requirements.
- Mock username availability validation.
- Email validation.
- Terms and privacy agreement.
- Create account action.
- Existing account login link.

Keep the signup experience simple and responsive.

### Authentication functionality

Verify navigation between:

- Welcome.
- Login.
- Signup.
- Forgot password.
- Verification UI.
- Main application.

Ensure keyboard handling and small-screen layouts work correctly.

This remains a frontend-only implementation.

---

# 5. COMPLETE APPLICATION FUNCTIONALITY AUDIT

This is one of the highest-priority tasks.

Currently, many UI elements exist but do not open or perform their expected actions.

You must inspect the entire application, not just the main screens.

Audit every:

- Button.
- Icon.
- Navigation item.
- Modal.
- Bottom sheet.
- Settings option.
- Menu.
- List item.
- Interactive card.
- Form.
- Gesture.

### Screens requiring inspection

- Onboarding.
- Authentication.
- Home.
- Explore.
- Create.
- Reels.
- Stories.
- Notifications.
- Messages.
- Conversation details.
- Search.
- User profiles.
- Comments.
- Image viewer.
- Settings.
- Edit profile.
- Privacy.
- Notification preferences.
- Appearance.
- Language.
- Saved posts.
- About.
- Help and support.

### Critical rule

Every visible interactive element must have a meaningful action.

A button that looks functional but does nothing is a bug.

If a feature requires a backend, implement a functional local mock interaction or an honest unavailable state.

Do not use decorative placeholders as substitutes for functionality.

---

# 6. NAVIGATION AND ANIMATED TAB BAR

Keep the existing five main navigation tabs:

1. Home.
2. Explore.
3. Create.
4. Notifications.
5. Profile.

Messages should remain accessible through an appropriate header or navigation shortcut.

### Fix tab animations

The active tab currently changes immediately instead of transitioning smoothly.

Fix this.

Implement:

- Animated active indicator.
- Smooth icon color transitions.
- Active/inactive icon styling.
- Subtle scale feedback.
- Natural spring movement.
- Consistent animation duration.
- No flickering.
- No abrupt visual changes.

Use React Native Reanimated.

Do not artificially delay navigation.

Animate the visual state independently from screen loading.

### Screen preservation

Implement lazy loading where appropriate.

Preserve screen state and scroll position when switching tabs whenever practical.

Avoid unnecessary screen remounting.

### Bottom tab bar spacing

Review the existing dimensions.

Inspect:

- Safe-area padding.
- Bottom spacing.
- Top spacing.
- Tab height.
- Icon size.
- Label spacing.
- Horizontal alignment.
- Touch target sizes.
- Background.
- Shadow or border.

Remove excessive empty space without making the tab bar cramped.

Maintain accessible touch targets, preferably 44–48 points or larger.

Ensure the tab bar does not cover important content.

Adapt or hide it appropriately in full-screen experiences such as Reels and Stories.

### Remove unwanted dot

There is a small dot appearing beside the SILM text in the navigation/header.

**Remove this dot completely.**

Do not replace it with another decorative indicator.

---

# 7. SCROLL-BASED NAVIGATION VISIBILITY

Implement proper scroll-aware navigation behavior.

The current bottom navigation and top navigation do not behave as expected while scrolling.

Use the following behavior:

### When scrolling down

- Hide the bottom tab bar smoothly.
- Hide or collapse the top navigation/header where appropriate.
- Give the user more screen space for content.
- Avoid abrupt disappearance.
- Avoid covering the scrolling content.

### When scrolling up

- Show the bottom tab bar again.
- Restore the top navigation/header where appropriate.
- Use smooth native animations.
- Keep the transition responsive.

### Technical requirements

- Use Reanimated shared values where appropriate.
- Detect scroll direction reliably.
- Add a small movement threshold to prevent flickering.
- Avoid triggering animations on every tiny scroll movement.
- Coordinate behavior across Home, Explore, and other appropriate scrolling screens.
- Do not apply this behavior to screens where navigation must remain fixed.
- Do not hide essential controls in forms, messages, or other contexts where doing so would hurt usability.

Ensure correct safe-area handling.

---

# 8. COMMENTS AND KEYBOARD HANDLING

There is a critical bug in the comment interface.

When users open comments and the keyboard appears, the keyboard overlaps the comment input.

In some cases, the input becomes invisible because it is positioned behind or underneath the keyboard.

Fix this completely.

### Required behavior

When opening comments:

1. Present the comment interface.
2. Display existing comments.
3. Keep the input anchored at the bottom of the visible comment area.
4. When the keyboard opens, automatically adjust the layout.
5. Keep the input fully visible above the keyboard.
6. Allow the comments list to scroll independently.
7. Preserve the input while scrolling comments.
8. Ensure the send button remains accessible.
9. Dismiss the keyboard naturally.
10. Support both iOS and Android.

### Technical requirements

- Use KeyboardAvoidingView or an appropriate keyboard-aware layout.
- Correctly handle iOS keyboard behavior.
- Correctly handle Android window resizing and keyboard insets.
- Account for safe areas.
- Avoid hardcoded keyboard heights.
- Avoid positioning the input using absolute values that break when the keyboard opens.
- Ensure bottom sheets adjust correctly when the keyboard appears.

Test this on different device sizes.

Apply the same keyboard-handling principles to message composition and other relevant input screens.

---

# 9. HOME FEED AND POSTS

Review and improve the existing Home experience.

Verify:

- Stories section.
- Feed posts.
- User information.
- Images.
- Captions.
- Likes.
- Comments.
- Sharing.
- Bookmarks.
- Follow buttons.
- Timestamps.
- Pull-to-refresh.
- Post navigation.
- Image viewer.

All interactions must update shared local state consistently.

### Image opening bug

Currently, tapping a post image does not open it properly in a larger view.

Fix this.

Implement a dedicated full-screen image viewer.

Requirements:

- Large image display.
- Preserve aspect ratio.
- Pinch-to-zoom.
- Double-tap zoom.
- Pan when zoomed.
- Smooth opening and closing.
- Easy dismissal.
- Multiple-image navigation where applicable.

Use Gesture Handler and appropriate native animation techniques.

---

# 10. REELS — COMPLETE FEATURE REVIEW

Reels is a major part of SILM.

Review and improve the existing Reels implementation rather than rebuilding it unnecessarily.

### Locations

Reels must be accessible through:

- Explore: dedicated discovery grid.
- Home: horizontal curated Reels section.

Do not add another permanent bottom navigation tab.

### Full-screen viewer

Implement:

- Vertical swipe navigation.
- Automatic active-video playback.
- Inactive-video pause.
- Tap to pause/resume.
- Mute/unmute.
- Progress indicator.
- Loading state.
- Error handling.
- Background/foreground playback management.

Only the active video should play.

### Engagement

Verify:

- Like/unlike.
- Double-tap-to-like.
- Comments.
- Share.
- Bookmark.
- Follow/unfollow.
- More options.
- Creator profile navigation.

### Video duration limit

Maximum duration: **100 seconds**.

The limit must be enforced everywhere a Reel can be created.

Use actual video metadata.

Duration must be checked in milliseconds:

`duration <= 100000`

Reject videos exceeding the limit.

Do not silently trim videos.

Display a clear validation message.

### Reel creation

Verify:

- Video selection.
- Video preview.
- Duration display.
- Validation.
- Caption.
- Hashtags.
- Cover preview.
- Local publishing.
- Explore integration.
- Home integration.

Use expo-video and compatible Expo APIs.

Prioritize playback performance and memory management.

---

# 11. STORIES

Audit the complete Stories feature.

Verify:

- Horizontal story list.
- Unseen indicators.
- Story creation.
- Image selection.
- Full-screen viewer.
- Progress indicator.
- Tap to advance.
- Tap to return.
- Swipe navigation.
- Pause/resume.
- Close.
- Profile navigation.
- Viewed/unviewed state.
- Local publishing.

Ensure Stories work correctly without overlapping the navigation bar or safe areas.

---

# 12. EXPLORE AND SEARCH

Ensure Explore is fully interactive.

Verify:

- Search input.
- Search results.
- Trending content.
- Suggested accounts.
- Topic discovery.
- Reels grid.
- Image discovery.
- User profile navigation.
- Post navigation.

Search should return relevant local mock results.

Do not leave nonfunctional search controls.

---

# 13. MESSAGES

Messages currently have navigation and functionality problems.

Fix the entire messaging experience.

Verify:

- Messages shortcut opens.
- Conversation list loads.
- Search conversations works.
- Selecting a conversation opens the chat.
- User profile navigation works.
- Message history displays correctly.
- Incoming and outgoing message bubbles are differentiated.
- Message input is visible.
- Keyboard does not overlap the input.
- Send button works.
- New messages appear immediately.
- Timestamps update.
- Unread indicators update.
- Back navigation works.

Use realistic local mock data.

No backend or real-time messaging is required.

---

# 14. NOTIFICATIONS

Verify:

- Notification list opens.
- Likes.
- Comments.
- Followers.
- Mentions.
- Story interactions.
- Read/unread states.
- Mark all as read.
- Notification navigation.

Tapping a notification must open the relevant post, Reel, profile, or other appropriate destination.

Use local state.

---

# 15. SETTINGS — COMPLETE FUNCTIONALITY AUDIT

Inspect every item inside Settings.

Do not leave settings as decorative UI.

Verify:

- Edit Profile.
- Account Settings.
- Privacy.
- Notification Preferences.
- Appearance.
- Dark Mode.
- Light Mode.
- System Theme.
- Language.
- Saved Posts.
- About SILM.
- Terms and Conditions.
- Privacy Policy.
- Help and Support.
- Log Out.

### Theme functionality

Dark mode and light mode are currently not working correctly.

Fix them.

Requirements:

- Light mode must apply throughout the entire application.
- Dark mode must apply throughout the entire application.
- System mode must follow device preferences.
- The selected theme must update immediately.
- Persist the selected theme locally.
- All screens, modals, bottom sheets, inputs, navigation bars, and icons must respect the active theme.
- Avoid hardcoded colors that break theme consistency.

Use centralized theme tokens.

### Language

English is the only active language.

Keep the localization architecture ready for Uzbek.

Do not display an incomplete Uzbek translation as a finished option.

### General settings rule

Every visible setting must open or perform its intended action.

---

# 16. UI/UX DESIGN REFINEMENT

Review the entire application for visual consistency.

Use the supplied SILM branding as the foundation.

The design should feel:

- Premium.
- Modern.
- Clean.
- Distinctive.
- Community-oriented.
- Responsive.
- Native.
- Carefully crafted.

Inspect:

- Typography.
- Spacing.
- Colors.
- Alignment.
- Icons.
- Buttons.
- Shadows.
- Borders.
- Modals.
- Bottom sheets.
- Empty states.
- Loading states.
- Error states.
- Animations.

Avoid:

- Generic AI-looking designs.
- Excessive gradients.
- Excessive glass effects.
- Unnecessary decorative elements.
- Random component styles.
- Inconsistent spacing.
- Unnecessary animations.

Preserve existing good design decisions.

Do not redesign screens without a clear reason.

---

# 17. SHARED STATE AND FRONTEND FUNCTIONALITY

This is a frontend-only project.

Do not build:

- Backend.
- Database.
- Real authentication APIs.
- Real-time messaging infrastructure.
- Video storage infrastructure.
- Server-side recommendation systems.

Use realistic mock data and local state.

Ensure consistent shared state for:

- Posts.
- Likes.
- Comments.
- Bookmarks.
- Followers.
- Stories.
- Reels.
- Notifications.
- Messages.
- Profile.
- Settings.

For example, liking a Reel in Explore must also show it as liked when opening the same Reel in the full-screen viewer.

Avoid duplicated independent state for the same content.

Every interaction must produce visible and consistent feedback.

---

# 18. PERFORMANCE AND RESPONSIVENESS

Test on different iPhone and Android screen sizes.

Prioritize:

- Safe areas.
- Keyboard behavior.
- Scroll performance.
- Image loading.
- Video playback.
- Navigation transitions.
- Memory management.
- Animation performance.

Avoid:

- Unnecessary re-renders.
- Multiple active video players.
- Excessive image loading.
- Unnecessary screen remounting.
- Layout overflow.
- Hidden buttons.
- Content behind the keyboard.
- Content behind the navigation bar.

Respect reduced-motion preferences where practical.

---

# 19. MANDATORY QA AND TESTING

Do not assume the application works just because the code compiles.

Run the application and test the actual interfaces.

### Required testing

- App startup.
- Logo transparency.
- Branding consistency.
- Startup animation.
- Login.
- Signup.
- Google entry point.
- Apple entry point.
- Email validation.
- Main navigation.
- Tab animation.
- Scroll-based navigation visibility.
- Explore.
- Search.
- Reels playback.
- Reels duration validation.
- Stories.
- Post interactions.
- Image viewer.
- Pinch-to-zoom.
- Comments.
- Keyboard handling.
- Message composition.
- Notifications.
- Profile.
- Settings.
- Dark mode.
- Light mode.
- System theme.
- Media picker.
- Image publishing.
- Reel publishing.
- Back navigation.

### Code checks

Run:

- TypeScript validation.
- ESLint.
- Expo diagnostics.
- Expo bundling.

Fix errors introduced by your changes.

### Important testing honesty

Do not claim that something has been tested on a real iPhone or Android device unless it was actually tested on that device.

Clearly distinguish:

- Code-level verification.
- Simulator/emulator testing.
- Physical device testing.

If a device is unavailable, document that limitation.

---

# 20. IMPLEMENTATION ORDER

Follow this order to avoid conflicting changes.

PHASE 1 — Existing project inspection
- Inspect project architecture.
- Inspect branding assets.
- Review dependencies.
- Identify existing functionality.
- Identify broken interactions.
- Record important bugs.

PHASE 2 — Rebranding
- Replace Koprik with SILM.
- Replace logos and icons.
- Fix logo transparency.
- Update splash screen.
- Update colors.
- Remove the small dot beside SILM.
- Update metadata.

PHASE 3 — Startup and authentication
- Improve brand animation.
- Redesign welcome.
- Fix Google and Apple entry points.
- Improve email login.
- Improve signup.
- Verify navigation.

PHASE 4 — Navigation
- Fix tab animations.
- Fix tab spacing.
- Implement scroll-aware header and tab bar.
- Preserve screen state.
- Verify safe areas.

PHASE 5 — Critical interaction bugs
- Fix comments keyboard overlap.
- Fix image viewer.
- Fix Messages.
- Fix Search.
- Fix Notifications.
- Fix Settings.
- Fix dark and light modes.

PHASE 6 — Social feature audit
- Home.
- Explore.
- Posts.
- Likes.
- Comments.
- Sharing.
- Bookmarks.
- Stories.
- Reels.
- Media creation.

PHASE 7 — Final UI refinement
- Review spacing.
- Typography.
- Colors.
- Animations.
- Responsive behavior.
- Empty and error states.

PHASE 8 — QA
- Run application.
- Test actual interactions.
- Run static checks.
- Fix issues.
- Prepare final report.

Do not stop after producing an audit report. Implement the fixes.

---

# 21. FINAL ACCEPTANCE CRITERIA

The task is complete only when:

1. All obsolete Koprik branding has been replaced with SILM.
2. The supplied S logo is used correctly.
3. The logo has no unwanted white background.
4. The tagline is correct.
5. Startup animation works.
6. Login and signup are polished and functional.
7. Google and Apple entry points work honestly.
8. The bottom tab animation is smooth.
9. Tab bar spacing is appropriate.
10. The small dot beside SILM is removed.
11. The header and bottom bar hide/show appropriately during scrolling.
12. Comments input remains visible above the keyboard.
13. Post images open in a full-screen viewer.
14. Image zoom works.
15. Reels work correctly.
16. Stories work correctly.
17. Search works.
18. Messages work.
19. Notifications work.
20. Every Settings item works.
21. Dark and light modes work application-wide.
22. Media creation works locally.
23. The 100-second Reel limit is enforced.
24. Shared state remains consistent.
25. No visible interactive control is left without an action.
26. The application builds successfully.
27. Remaining limitations are documented honestly.

---

# 22. FINAL REPORT

When implementation is finished, provide:

1. Branding changes.
2. Authentication improvements.
3. Navigation improvements.
4. Scroll behavior improvements.
5. Keyboard handling fixes.
6. Image viewer improvements.
7. Reels and Stories improvements.
8. Messages and Notifications fixes.
9. Settings and theme fixes.
10. Other bugs discovered and fixed.
11. Dependencies added or changed.
12. Tests actually performed.
13. Test results.
14. Remaining limitations.
15. Backend functionality still required.

Do not claim completion for features that were not implemented or tested.

**Final instruction:**

Start by inspecting the existing SILM workspace.

Do not rebuild the project from scratch.

Do not delete working features.

Do not blindly overwrite existing components.

Work systematically, implement actual fixes, test the result, and prioritize functional correctness over merely making the interface look finished.

SILM — A World at Peace, People Connected.