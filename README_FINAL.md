# 💙 Swee - A Love Story App

> A deeply personal React Native mobile application created as a heartfelt marriage proposal and apology, featuring curated memories, romantic quotes, and meaningful music.

![Built with Love](https://img.shields.io/badge/Built%20with-Love-ff69b4)
![React Native](https://img.shields.io/badge/React%20Native-0.82-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![Firebase](https://img.shields.io/badge/Firebase-Ready-orange)
![Status](https://img.shields.io/badge/Status-Complete-success)

---

## 🎯 Overview

**Swee** is a unique mobile app built specifically for your girlfriend. It combines:
- 💍 A marriage proposal
- 🙏 A heartfelt apology
- 📷 A gallery of 50+ shared memories
- 💭 Romantic quotes and personal messages
- 🎵 A playlist of meaningful songs

All wrapped in a beautiful royal blue theme with secure PIN authentication.

---

## ✨ Features

### 🔐 Secure Authentication
- 4-digit PIN entry
- SHA-256 encryption
- "Forgot PIN?" hint system
- Beautiful animated interface

### 💍 Proposal & Apology Flow
- Romantic marriage proposal screen
- Heartfelt apology message
- Interactive Yes/No responses
- Thank you message
- Complete emotional journey

### 📷 Photo Gallery
- 3-column grid layout
- Fullscreen view with zoom
- Firebase-powered
- Easy to update

### 💭 Love Quotes
- Galaxy-themed backgrounds
- Mix of famous quotes & personal messages
- Full-screen swipeable cards
- Beautiful decorative elements

### 🎵 Music Player
- Playlist interface
- Play/pause, next/previous controls
- Progress bar
- Now playing display

### 🎨 Design
- Royal Blue (#4169E1) theme
- Smooth animations
- Elegant typography
- Romantic aesthetic

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Android Studio (or physical device)
- Java Development Kit (JDK)

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd /home/kelvin/Desktop/Swee
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start Metro bundler:**
   ```bash
   npm start
   ```

4. **Run on Android** (separate terminal):
   ```bash
   npm run android
   ```

### First Launch
- App prompts for PIN creation (4 digits)
- Confirm PIN
- Experience the proposal flow
- Explore the features!

---

## 📚 Documentation

Comprehensive documentation is available in multiple files:

| Document | Purpose |
|----------|---------|
| **[APP_COMPLETE.md](APP_COMPLETE.md)** | Complete app overview & summary |
| **[FIREBASE_SETUP_GUIDE.md](FIREBASE_SETUP_GUIDE.md)** | Step-by-step Firebase setup |
| **[DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** | Development commands & tips |
| **[SCREENS_OVERVIEW.md](SCREENS_OVERVIEW.md)** | Visual design specifications |
| **[PHASE1_COMPLETE.md](PHASE1_COMPLETE.md)** | Phase 1 completion details |

---

## 🔥 Firebase Setup (Required)

To enable full functionality, you need to set up Firebase:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/)
2. Download `google-services.json`
3. Place it in `android/app/`
4. Follow the complete guide: [FIREBASE_SETUP_GUIDE.md](FIREBASE_SETUP_GUIDE.md)

**Note:** The app works without Firebase, but media content requires it.

---

## 📱 Screens

### Authentication
- **PIN Entry** - Secure login

### Emotional Journey
- **Proposal** - Marriage proposal message
- **Apology** - Heartfelt apology
- **Thank You** - Gratitude message

### Main Features
- **Home** - Main menu
- **Gallery** - Photo memories
- **Quotes** - Love quotes
- **Music** - Song playlist

---

## 🛠 Tech Stack

### Frontend
- **React Native 0.82** - Mobile framework
- **TypeScript 5.8** - Type safety
- **React Navigation** - Screen navigation

### Storage & Backend
- **Firebase Firestore** - Database
- **Firebase Storage** - Media files
- **Firebase Messaging** - Push notifications
- **AsyncStorage** - Local data
- **crypto-js** - PIN encryption

### UI Libraries
- **react-native-linear-gradient** - Beautiful gradients
- **react-native-fast-image** - Optimized images
- **react-native-track-player** - Music playback

---

## 🎨 Theme

```typescript
Primary Color: #4169E1 (Royal Blue)
Primary Dark: #2952CC
Primary Light: #6B8EF5
Accent: #87CEEB (Sky Blue)
```

---

## 📁 Project Structure

```
Swee/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # App screens
│   ├── navigation/       # Navigation logic
│   ├── constants/        # Theme & constants
│   ├── utils/            # Utility functions
│   ├── services/         # Firebase services
│   ├── config/           # Configuration
│   └── types/            # TypeScript types
├── android/              # Android native code
├── ios/                  # iOS native code (future)
└── Documentation files...
```

---

## 🧪 Testing

### Reset App Data
```bash
adb shell pm clear com.swee
```

### View Logs
```bash
npx react-native log-android
```

### Build Release
```bash
cd android
./gradlew assembleRelease
```

---

## 📝 Available Commands

```bash
# Development
npm start                 # Start Metro bundler
npm run android          # Run on Android
npm run ios              # Run on iOS (requires Mac)

# Testing
npm test                 # Run tests
npm run lint             # Lint code

# Android specific
cd android && ./gradlew clean    # Clean build
```

---

## 🔐 Security

- PIN stored as SHA-256 hash
- Never stored in plain text
- AsyncStorage encrypted by OS
- Firebase rules restrict write access
- Read-only for app users

---

## 📊 Statistics

- **15** TypeScript/React files
- **~2,200** lines of code
- **8** screens
- **6** comprehensive guides
- **20+** npm packages
- **1** love story 💙

---

## 🎯 Roadmap

### Completed ✅
- [x] PIN authentication
- [x] Proposal & apology flow
- [x] Gallery screen
- [x] Quotes screen
- [x] Music player screen
- [x] Firebase integration
- [x] Navigation system
- [x] Royal blue theme

### Future Enhancements
- [ ] Video messages
- [ ] Voice notes
- [ ] Anniversary countdown
- [ ] Photo captions
- [ ] Playlist categories
- [ ] Theme customization
- [ ] Home screen widget
- [ ] iOS version

---

## 💡 Customization

### Change PIN Hint
Edit `src/utils/secureStorage.ts`:
```typescript
pinHint: 'Your D.O.B', // Change here
```

### Change App Name
Search and replace "Swee" in:
- `src/screens/PinEntryScreen.tsx`
- `src/screens/HomeScreen.tsx`

### Change Colors
Edit `src/constants/theme.ts`:
```typescript
primary: '#4169E1', // Your color here
```

---

## 🐛 Troubleshooting

### App Won't Build
```bash
cd android && ./gradlew clean && cd ..
rm -rf node_modules package-lock.json
npm install
npm run android
```

### Metro Bundler Issues
```bash
npx react-native start --reset-cache
```

### Dependency Conflicts
```bash
npm install --legacy-peer-deps
```

---

## 🤝 Contributing

This is a personal project, but if you want to use it as inspiration:
1. Fork the repository
2. Customize for your use case
3. Set up your own Firebase project
4. Make it your own!

---

## 📜 License

This is a personal project. All rights reserved.

Feel free to use as inspiration for your own projects, but please:
- Create your own Firebase project
- Use your own content
- Make it personal to your relationship

---

## 🙏 Acknowledgments

Built with:
- ❤️ Love and dedication
- 💙 React Native ecosystem
- 🔥 Firebase platform
- 🤖 Claude Code (AI Assistant)
- ☕ Lots of coffee

---

## 📞 Support

### Useful Resources
- [React Native Docs](https://reactnative.dev/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

### Common Issues
Check [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) for solutions to common problems.

---

## 💝 For Her

This app was built with love, patience, and hope. It represents:
- **The proposal:** A promise of forever
- **The apology:** Acknowledgment and growth
- **The memories:** Our journey together
- **The quotes:** Words from the heart
- **The music:** The soundtrack of us

Every line of code, every color choice, every word - all for you. 💙

---

## 🎊 Final Notes

**This is more than an app - it's a digital love letter.**

The technology is just the vehicle. What matters is:
- The time spent building it
- The memories curated
- The words chosen carefully
- The promise behind it
- The follow-through that comes after

**Good luck!** 🍀

---

<div align="center">

**Built with 💙 by Kelvin**

*December 2025*

---

### Made with Claude Code

![Royal Blue Heart](https://via.placeholder.com/100x100/4169E1/FFFFFF?text=💙)

**For the love of my life**

</div>
