# Koprik

### Connecting the Uzbek Community in Afghanistan.

**Koprik (کوپریک)** is a modern social networking application designed to bring the Uzbek community in Afghanistan closer together through meaningful connections, shared experiences, and community-driven content.

Built with React Native and Expo, Koprik aims to provide a welcoming digital space where people can connect, discover, communicate, and share moments with their community.

---

## About the Project

Koprik is designed around a simple idea: creating a digital bridge between people, communities, and cultures.

The platform focuses on providing an intuitive and engaging social experience, combining familiar social networking features with a distinct identity inspired by the community it serves.

The application is currently in its frontend development phase, with an emphasis on visual quality, user experience, performance, and scalable architecture.

## Vision

To build a connected digital community where Uzbek people in Afghanistan can:

- Connect with friends and new people.
- Share their experiences, photos, and everyday moments.
- Discover interesting people and community content.
- Communicate through private conversations.
- Build meaningful relationships.
- Stay connected to their community and culture.

## Features

The frontend preview includes these local-first screens and interactions:

| Feature       | Description                                                                           |
| ------------- | ------------------------------------------------------------------------------------- |
| Home Feed     | Browse mock community posts; like, save, comment inline, and follow.                 |
| Stories       | Create a local photo story and view, swipe, or tap through stories.                   |
| Explore       | Search mock people and posts, browse interests, and open the community Reels grid.    |
| Koprik Reels  | Browse a vertical video feed; like, comment, save, share, follow, and mute locally.   |
| Create        | Create a photo post or choose a video Reel up to 100 seconds long.                    |
| Notifications | Browse and mark mock activity as read.                                                |
| User Profiles | Edit your local profile, explore people, and browse saved posts.                      |
| Messaging     | Search mock conversations and send local messages.                                    |
| Settings      | Store local appearance, notification, and privacy preferences.                        |

_Authentication, messages, and social actions are frontend mock interactions. There is no server or real account service yet._

## Technology Stack

Koprik is built using modern mobile development technologies.

| Technology                   | Purpose                             |
| ---------------------------- | ----------------------------------- |
| React Native                 | Cross-platform mobile development   |
| Expo                         | Development and application tooling |
| TypeScript                   | Type safety and maintainability     |
| Expo Router                  | File-based navigation               |
| NativeWind                   | Tailwind CSS-style styling          |
| React Native Reanimated      | Native animations                   |
| React Native Gesture Handler | Gesture interactions                |
| Expo Video                   | Reel playback and video previews    |
| Zustand                      | Application state management        |

## Language Support

Koprik is intended to support two languages:

- **English** — Current development language.
- **Uzbek (O'zbekcha)** — Planned future localization.

The application architecture is being prepared for multilingual support.

## Project Status

**Current phase: Frontend Development**

The current focus is building the mobile interface, establishing the design system, implementing navigation, and developing interactive frontend experiences.

Backend services, database integration, real authentication, and production infrastructure are planned for future development.

## Getting Started

### Prerequisites

Before getting started, make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git
- Expo Go (for physical device testing)

### Installation

The Expo app lives in `mobile/`. From the repository root, run:

```bash
cd mobile
npm install
npm start
```

The Expo development server shows a QR code for Expo Go. Press `w` to open the web app. The app is also available through these scripts:

```bash
npm run android
npm run ios
npm run web
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run format:check
```

### Run on a Device

1. Install Expo Go on your iOS or Android device.
2. Start the development server.
3. Connect your computer and mobile device to the same Wi-Fi network.
4. Scan the QR code displayed in your terminal.
5. Open the project in Expo Go.

You can now develop and preview Koprik directly on your device.

## Project Structure

The project follows a modular and scalable architecture.

```text
mobile/
├── app/                 # Expo Router screens and layouts
├── assets/images/       # App icon, in-app logo, and web favicon
├── src/components/      # Shared UI, navigation, and auth components
├── src/data/            # Typed mock users, posts, and stories
├── src/localization/    # English strings and locale setup
├── src/store/           # Persisted frontend-only Zustand state
├── src/theme/           # Koprik design tokens
└── package.json
```

Brand files keep their intended roles: `icon.png` is the app icon, `logo.png` is used inside Koprik and on the splash screen, and `favicon.png` is used only by the web app.

_The structure may evolve as development progresses._

## Development Philosophy

Koprik is being developed with an emphasis on:

- **User Experience:** Simple, intuitive, and accessible interactions.
- **Design Quality:** A distinctive visual identity and consistent design system.
- **Performance:** Smooth animations and responsive interactions.
- **Scalability:** Modular architecture designed for future expansion.
- **Maintainability:** Clean TypeScript code and reusable components.
- **Community:** A product experience that reflects the needs of its intended audience.

## Roadmap

- [x] Project concept and brand identity
- [x] Initial technology stack selection
- [x] Project initialization and architecture
- [x] Koprik design tokens and reusable UI primitives
- [x] Onboarding and mock authentication interfaces
- [x] Home feed and local stories
- [x] Explore and discovery
- [x] User profiles and settings
- [x] Notifications
- [x] Messaging interface
- [x] Liquid Glass navigation and native motion
- [x] Local Koprik Reels discovery, viewer, and video selection
- [ ] Backend and database integration
- [ ] Authentication and user management
- [ ] Uzbek language localization
- [ ] Testing and production release

## Contributing

Koprik is an evolving project, and contributions, ideas, and constructive feedback are welcome.

If you are interested in contributing, feel free to open an issue or submit a pull request.

Please keep contributions consistent with the project's architecture, coding standards, and design principles.

## License

The licensing terms for Koprik have not yet been established.

A license will be added when the project is ready for public distribution.

---

<p align="center">
  <strong>Koprik · کوپریک</strong><br/>
  <em>Building connections. Bringing communities closer.</em>
</p>
