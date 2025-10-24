# ETH-ELink Development Guide

This is your React Native app built with Expo that can be deployed to both mobile platforms (Android/iOS) and as a web application.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (will be installed automatically)

### Development Commands

```bash
# Start the development server
npm start

# Run on web browser
npm run web

# Run on Android (requires Android Studio or physical device)
npm run android

# Run on iOS (requires macOS and Xcode)
npm run ios

# Reset the project (clears cache)
npm run reset-project
```

## 📱 Mobile Development

### Testing on Physical Device
1. Install **Expo Go** app from Google Play Store or App Store
2. Run `npm start` 
3. Scan the QR code with Expo Go (Android) or Camera app (iOS)

### Android Development
- Install Android Studio
- Set up Android emulator or connect physical device
- Run `npm run android`

### iOS Development (macOS only)
- Install Xcode
- Set up iOS simulator or connect physical device  
- Run `npm run ios`

## 🌐 Web Development

The app is already configured for web deployment with:
- `react-native-web` for web compatibility
- Expo Router for navigation that works on both mobile and web
- Static export configuration in `app.json`

To run on web: `npm run web`
Then open http://localhost:8081 in your browser

## 📦 Building for Production

### Android (Play Store)
```bash
# Build APK/AAB for Play Store
npx expo build:android

# Or use EAS Build (recommended)
npx eas build --platform android
```

### iOS (App Store) 
```bash
# Build IPA for App Store (requires macOS)
npx expo build:ios

# Or use EAS Build (recommended)
npx eas build --platform ios
```

### Web Deployment
```bash
# Export web build
npx expo export:web

# The built files will be in the 'web-build' directory
# Deploy these files to any static hosting service like:
# - Vercel
# - Netlify  
# - GitHub Pages
# - Firebase Hosting
```

## 🛠 Project Structure

```
eth-elink/
├── app/                    # App screens (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   ├── _layout.tsx        # Root layout
│   └── modal.tsx          # Modal screen
├── assets/                # Images, fonts, etc.
├── components/            # Reusable components
├── constants/             # App constants
├── hooks/                 # Custom hooks
├── app.json              # Expo configuration
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript configuration
```

## 🔧 Configuration

### App Details (app.json)
- Update `name`, `slug`, `version`
- Configure icons and splash screens
- Set up deep linking with `scheme`
- Configure platform-specific settings

### Publishing
- For Play Store: Update Android package name
- For App Store: Update iOS bundle identifier
- For web: Configure domain and SEO settings

## 📚 Key Features

✅ **Cross-platform**: Single codebase for mobile and web
✅ **TypeScript**: Type safety and better development experience  
✅ **Expo Router**: File-based routing system
✅ **Modern React**: React 19 with latest features
✅ **Web Ready**: Built-in web support with react-native-web
✅ **Navigation**: Tab and stack navigation pre-configured
✅ **Theming**: Dark/light theme support

## 🚀 Next Steps

1. Customize your app icon and splash screen in `assets/images/`
2. Update app name and details in `app.json`
3. Start building your screens in the `app/` directory
4. Add components in the `components/` directory
5. Test on both mobile and web regularly
6. Set up EAS Build for easier deployment

## 📱 Publishing to Stores

### Google Play Store
1. Build signed APK/AAB
2. Create Google Play Console account
3. Upload your app and fill store listing
4. Submit for review

### Apple App Store  
1. Build signed IPA (requires macOS)
2. Create Apple Developer account
3. Upload via App Store Connect
4. Submit for review

### Web Deployment
1. Run `npx expo export:web`
2. Deploy `web-build/` folder to hosting service
3. Configure custom domain if needed

Happy coding! 🎉