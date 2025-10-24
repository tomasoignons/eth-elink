# ETH Link Departure App �

A mobile application built with Expo and React Native that displays the next departure times for ETH Link buses. The app works completely offline with all schedule data stored internally.

## Features

- **Offline Functionality**: All bus schedules and data are stored internally, no internet required
- **Real-time Departures**: Shows next departure time and countdown for selected routes
- **Intuitive Interface**: Simple tap-to-select interface for choosing departure and destination stations
- **Complete Schedule**: View all upcoming departures for the day
- **Auto-refresh**: Updates every 30 seconds to keep departure times current

## ETH Link Stations

- **Haldenegg**
- **ETH Hönggerberg**
- **Bahnhof HB** (Main Station)
- **ETH Universitätspital** (University Hospital)

## Bus Schedule

- **Operating Hours**: 6:00 AM - 7:00 PM daily
- **Departure Pattern**: Every hour at XX:10 (e.g., 6:10, 7:10, 8:10, etc.)
- **Routes**: Direct connections available between all stations

## How to Use

1. **Select Route**: Tap a station in the "From" column, then tap a destination in the "To" column
2. **View Departure**: See the next departure time and countdown
3. **Check Schedule**: Scroll down to see all upcoming departures for the day
4. **New Route**: Tap "Back" to select a different route

## Installation and Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Run on your device:
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or use an emulator/simulator

## Project Structure

```
constants/
├── bus-data.ts          # Bus stops and route definitions
└── theme.ts            # App theme configuration

utils/
└── bus-utils.ts        # Departure time calculations

components/
├── station-selector.tsx # Station selection interface
└── departure-display.tsx # Departure information screen

app/
└── (tabs)/
    └── index.tsx       # Main app screen
```

## Technical Details

- **Framework**: Expo SDK ~54.0.9
- **Language**: TypeScript
- **Styling**: TailwindCSS with DaisyUI via NativeWind
- **UI Components**: React Native with TailwindCSS classes
- **Navigation**: Expo Router
- **Gesture Handling**: React Native Gesture Handler
- **Offline Storage**: All data embedded in app constants

## Development

The app is designed to be completely self-contained with no external dependencies for bus schedule data. All schedule information is stored in `constants/bus-data.ts` and can be easily modified to accommodate different schedules or seasonal changes.

### Styling with TailwindCSS
This project uses **TailwindCSS** with **DaisyUI** components via **NativeWind** for styling:
- Utility-first CSS framework for rapid development
- Pre-built DaisyUI components (buttons, cards, alerts)
- Custom ETH-themed color palette
- Responsive design utilities
- See `TAILWIND.md` for detailed usage guide

### Modifying Bus Schedules
1. Edit `DEFAULT_SCHEDULE` in `constants/bus-data.ts`
2. Adjust operating hours, departure patterns, or operating days
3. The app will automatically use the new schedule

### Styling Components
```jsx
// Use TailwindCSS classes instead of StyleSheet
<TouchableOpacity className="btn btn-primary">
  <Text className="text-white font-semibold">Button Text</Text>
</TouchableOpacity>
```

## Future Enhancements

- Seasonal schedule variations
- Notifications for upcoming departures
- Route optimization suggestions
- Integration with real-time delays (when online)

---

Built with ❤️ for ETH community