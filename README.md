# Expense Tracker

A simple expense tracking app built with React Native and Expo. Track your income and expenses with charts and categories.

## Features

- Add income and expenses
- View balance, income, and expense totals
- Charts to visualize spending by category
- Dark/light theme support
- Daily notification reminders
- Filter by week, month, or all time

## Screenshots

<div align="center">
  <img src="./assets/screenshots/dashboard_app.jpg" alt="Dashboard Screen" width="300"/>
  <img src="./assets/screenshots/add_app.jpg" alt="Add Transaction" width="300"/>
  <img src="./assets/screenshots/Analytics_app.jpg" alt="Analytics Screen" width="300"/>
</div>

## Tech Stack

- React Native
- Expo
- TypeScript
- React Context for state management
- AsyncStorage for data persistence
- React Native Chart Kit for charts
- NativeWind for styling

## Getting Started

### Prerequisites

- Node.js
- Expo CLI
- iOS Simulator or Android Emulator

### Installation

1. Clone the repo

   ```bash
   git clone https://github.com/Normi333/expense-tracker.git
   cd expense-tracker
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the app

   ```bash
   npm start
   ```

4. Run on device
   ```bash
   npm run ios    # for iOS
   npm run android # for Android
   ```

## How to Use

1. **Add Transaction**: Tap the + button to add income or expense
2. **View Dashboard**: See your balance, income, and expenses on the home screen
3. **Check Analytics**: View charts and spending breakdown in the Analytics tab
4. **Change Theme**: Toggle between light and dark mode in Settings

## Categories

The app includes these expense categories:

- 🍔 Food
- 🚗 Transport
- 🛍️ Shopping
- 📄 Bills
- 🎬 Entertainment
- 📦 Other

## Data Structure

```typescript
interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: "income" | "expense";
  date: Date;
  createdAt: Date;
}
```

## Building for Production

```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Future Features

- Budget tracking
- Export data to CSV
- Receipt photos
- Recurring transactions
- Custom categories

## Contributing

Feel free to open issues and pull requests!
