# Swee App - Developer Guide

## Quick Start

### Running the App

1. **Start Metro Bundler:**
   ```bash
   npm start
   ```

2. **Run on Android** (in a separate terminal):
   ```bash
   npm run android
   ```

3. **Or run on iOS:**
   ```bash
   npm run ios
   ```

### Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint code
npm run lint

# Clean Android build
cd android && ./gradlew clean && cd ..
```

## Project Architecture

### Folder Structure

```
Swee/
├── android/              # Android native code
├── ios/                  # iOS native code
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # App screens
│   ├── constants/        # Constants (theme, config)
│   ├── utils/           # Utility functions
│   └── types/           # TypeScript type definitions
├── App.tsx              # Root component
└── package.json         # Dependencies
```

### Key Files

- **[App.tsx](App.tsx)** - Root component with authentication state
- **[src/screens/PinEntryScreen.tsx](src/screens/PinEntryScreen.tsx)** - PIN entry/setup screen
- **[src/screens/HomeScreen.tsx](src/screens/HomeScreen.tsx)** - Main home screen
- **[src/components/PinInput.tsx](src/components/PinInput.tsx)** - PIN input component
- **[src/utils/secureStorage.ts](src/utils/secureStorage.ts)** - Secure storage utilities
- **[src/constants/theme.ts](src/constants/theme.ts)** - Theme configuration

## Theme System

### Colors

All colors are defined in [src/constants/theme.ts](src/constants/theme.ts):

```typescript
Colors.primary        // #4169E1 - Royal Blue
Colors.primaryDark    // #2952CC
Colors.primaryLight   // #6B8EF5
Colors.accent         // #87CEEB - Sky Blue
Colors.white          // #FFFFFF
Colors.text.primary   // #1A1A2E
Colors.text.light     // #FFFFFF
```

### Spacing

Use consistent spacing throughout:

```typescript
Spacing.xs    // 4px
Spacing.sm    // 8px
Spacing.md    // 16px
Spacing.lg    // 24px
Spacing.xl    // 32px
Spacing.xxl   // 48px
```

### Font Sizes

```typescript
FontSizes.xs     // 12
FontSizes.sm     // 14
FontSizes.md     // 16
FontSizes.lg     // 18
FontSizes.xl     // 24
FontSizes.xxl    // 32
FontSizes.xxxl   // 40
```

## Authentication System

### How It Works

1. **First Launch:**
   - App checks if it's first launch using `isFirstLaunch()`
   - If yes, shows PIN setup flow
   - User creates and confirms PIN
   - PIN is hashed and stored securely

2. **Subsequent Launches:**
   - App shows PIN entry screen
   - User enters PIN
   - PIN is verified against stored hash
   - On success, user is authenticated

3. **Forgot PIN:**
   - User taps "Forgot PIN?"
   - Hint is displayed: "Your D.O.B"
   - Hint auto-hides after 5 seconds

### Storage Structure

```typescript
// AsyncStorage keys
@swee_user_profile  // User profile with hashed PIN
@swee_first_launch  // First launch flag

// UserProfile structure
{
  userId: string,
  pinHash: string,              // SHA-256 hash
  pinHint: "Your D.O.B",
  hasSeenProposal: boolean,
  proposalResponse: "pending" | "yes" | "no",
  apologyResponse: "pending" | "yes" | "no",
  lastLoginDate: number,
}
```

### Security Functions

```typescript
// Hash a PIN
hashPin(pin: string): string

// Verify a PIN
verifyPin(pin: string, hashedPin: string): boolean

// Create initial PIN
createInitialPin(pin: string): Promise<UserProfile>

// Get user profile
getUserProfile(): Promise<UserProfile | null>

// Update last login
updateLastLogin(): Promise<void>
```

## Testing & Debugging

### Reset App Data

To test first-time setup again:

```bash
# Clear app data
adb shell pm clear com.swee
```

### View Logs

```bash
# Android logs
npx react-native log-android

# iOS logs
npx react-native log-ios
```

### Common Issues

**Metro bundler won't start:**
```bash
# Kill existing processes
npx react-native start --reset-cache
```

**Android build fails:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**Dependencies issue:**
```bash
rm -rf node_modules package-lock.json
npm install
cd ios && pod install && cd ..  # iOS only
```

## Adding New Screens

1. Create screen component in `src/screens/`
2. Import and use in `App.tsx` or navigation
3. Follow existing patterns for styling

Example:

```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes } from '../constants/theme';

export const NewScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    color: Colors.primary,
  },
});
```

## Phase Roadmap

### ✅ Phase 1: PIN Authentication (COMPLETED)
- PIN entry system
- Secure storage
- Forgot PIN functionality
- Royal blue theme
- Basic home screen

### 🚧 Phase 2: Proposal & Apology Flow (NEXT)
- Proposal screen
- Apology screen
- Thank you message
- Flow navigation

### 📋 Phase 3: Content Features
- Gallery screen
- Quotes screen
- Music player screen

### 📋 Phase 4: Firebase Integration
- Firebase setup
- Cloud storage
- Firestore database
- Content management

### 📋 Phase 5: Notifications & Polish
- Push notifications
- UI/UX polish
- Performance optimization

## Best Practices

1. **Always use theme constants** - Don't hardcode colors/sizes
2. **TypeScript types** - Define types for all data structures
3. **Error handling** - Wrap async operations in try/catch
4. **Component reusability** - Extract common UI into components
5. **Consistent naming** - Use clear, descriptive names
6. **Comments** - Add comments for complex logic only

## Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)

## Getting Help

If you encounter issues:

1. Check this guide
2. Review error messages in Metro bundler
3. Check Android Studio logcat
4. Search for similar issues on Stack Overflow
5. Consult React Native documentation

---

**Happy Coding!** 💙
