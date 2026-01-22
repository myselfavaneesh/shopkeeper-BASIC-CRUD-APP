# Shopkeeper - Inventory Management App

A mobile inventory management application built with [**React Native**](https://reactnative.dev). Shopkeeper helps you track product stock levels, manage inventory, and monitor low-stock items with an intuitive and user-friendly interface.

## 📋 Features

- **Dashboard View**: Central hub with quick access to all inventory features
- **All Items List**: View complete inventory with real-time stock levels
  - Color-coded items (Green for adequate stock, Red for low stock)
  - Display item names and quantities with units
- **Low Stock Alerts**: Identify products with stock below threshold
- **Create & Manage Items**: Add new products to inventory
- **Edit Items**: Update existing product details
- **Delete Items**: Remove products from inventory
- **Bottom Tab Navigation**: Easy navigation between different views (when enabled)

## 🎯 Core Screens

### HomeScreen
Main dashboard with three navigation tabs:
- **All Items**: Display all products with their current stock levels
- **Low Stock**: Filter and display items with critically low stock
- **Create**: Add new products or edit existing ones

### AllItems Screen
Displays a color-coded list of all inventory items:
- Green background: Stock is at healthy levels (≥10 units)
- Red background: Stock is low (<10 units)
- Shows item name and quantity with unit (kg, etc.)

### CreateScreen
Full inventory management interface:
- Add new items with name and stock amount
- Edit existing items inline
- Delete items from inventory
- Real-time form handling

## 🛠️ Tech Stack

- **Framework**: React Native 0.83.1
- **Language**: JavaScript/JSX
- **State Management**: React Hooks (useState)
- **Navigation**: React Navigation (Bottom Tabs)
- **Build Tool**: Metro
- **Testing**: Jest
- **Code Quality**: ESLint, Prettier
- **Runtime**: Node.js ≥20

### Dependencies
- `@react-navigation/bottom-tabs`: Tab-based navigation
- `@react-navigation/native`: Navigation framework
- `react-native-gesture-handler`: Gesture handling
- `react-native-safe-area-context`: Safe area management
- `react-native-screens`: Optimized screens

## 📦 Getting Started

> **Prerequisites**: Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Installation

1. **Install Dependencies**
```sh
npm install
# OR
yarn install
```

2. **For iOS Only** (Install CocoaPods):
```sh
bundle install
cd ios && bundle exec pod install && cd ..
```

### Running the App

#### Start Metro (Development Server)
```sh
# Using npm
npm start

# Using Yarn
yarn start
```

#### Run on Android
In a new terminal:
```sh
# Using npm
npm run android

# Using Yarn
yarn android
```

#### Run on iOS
In a new terminal:
```sh
# Using npm
npm run ios

# Using Yarn
yarn ios
```

## 📁 Project Structure

```
shopkeeper/
├── src/
│   ├── Navigation/
│   │   └── BottomTabs.jsx          # Tab navigation setup
│   └── screens/
│       ├── HomeScreen.jsx          # Main dashboard
│       ├── AllItems.jsx            # Inventory list view
│       └── CreateScreen.jsx        # Create/edit items
├── android/                        # Android native files
├── ios/                            # iOS native files
├── App.jsx                         # App entry point
├── app.json                        # App configuration
├── package.json                    # Dependencies & scripts
├── tsconfig.json                   # TypeScript config
├── jest.config.js                  # Testing configuration
├── babel.config.js                 # Babel configuration
└── metro.config.js                 # Metro bundler config
```

## 🧪 Testing

Run tests using Jest:
```sh
npm test
# OR
yarn test
```

## 📝 Code Quality

### Linting
Check code quality with ESLint:
```sh
npm run lint
# OR
yarn lint
```

### Code Formatting
The project uses Prettier for consistent code formatting.

## 🎨 UI/UX Features

- **Color-Coded Status**: Visual indicators for stock levels
  - Green (#72C172): Healthy stock levels
  - Red (#FF5E5E): Low stock alert
  - Active buttons: Green highlight with white text
- **Responsive Layout**: Optimized for various mobile screen sizes
- **Intuitive Navigation**: Simple tab-based interface

## 📊 Sample Data

The app comes with pre-loaded sample inventory:
- Wheat (5 kg)
- Rice (15 kg)
- Basmati Rice (9 kg)
- Pulse (50 kg)
- Corn (19 kg)

## 🚀 Future Enhancements

- Persistent data storage (AsyncStorage/SQLite)
- Search and filter functionality
- Stock history and analytics
- Export inventory reports
- Multi-warehouse support
- Barcode scanning
- Push notifications for low stock

## 📄 License

This project is private and proprietary.

## 👨‍💼 Support

For issues or questions, please refer to the [React Native Documentation](https://reactnative.dev/docs/getting-started) or open an issue in the project repository.

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
