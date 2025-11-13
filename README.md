# PickBot - AI Prediction Market Prototype

🤖 A Polymarket-style AI prediction market platform built with React.js

## Overview

PickBot is a gamified prediction market platform where users select AI trading bots and predict market movements to earn rewards. This is a prototype demonstrating the concept with simulated data.

## Features

### 🤖 AI Bot Selection
- Browse and filter AI trading bots
- View detailed bot statistics (accuracy, return rate, win rate)
- Sort by multiple criteria (accuracy, return, trades)
- Filter by risk level (low, medium, high)

### 🎮 Game Modes

#### Single Pick Challenge
- Select an AI bot and predict market direction (UP/DOWN)
- Place virtual bets with customizable amounts
- Real-time 5-second simulation with results
- Win multipliers based on bot risk level

#### Bot Tournament
- Watch AI bots compete in elimination-style tournaments
- Bracket visualization with quarter-finals, semi-finals, and finals
- Simulate rounds to see winners advance

#### Daily Quests
- Complete daily challenges for bonus points
- Track progress with visual indicators
- Earn rewards for achievements

### 📊 Visualization
- **Prediction vs Actual Chart**: Line chart comparing bot predictions with actual market data
- **Performance Bar Chart**: Compare accuracy of top performing bots
- **Reward History Chart**: Track cumulative points over time

### 👤 User Profile
- View detailed statistics (wins, losses, win rate, streak)
- Badge and achievement system
- Game history with transaction details
- Leaderboard rankings

### 🏆 Leaderboard
- Real-time rankings based on total points
- See top players and compare stats
- Track your position in the community

## Technology Stack

- **Frontend Framework**: React.js 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v6
- **Charts**: Chart.js with react-chartjs-2
- **HTTP Client**: Axios
- **State Management**: React Context API

## Project Structure

```
src/
├── components/
│   ├── bot/           # Bot-related components
│   ├── charts/        # Chart components
│   ├── common/        # Shared components
│   └── game/          # Game-specific components
├── context/           # React Context for state management
├── data/              # Mock data and utilities
├── pages/             # Page components
└── utils/             # Utility functions
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will run at `http://localhost:5173` by default.

## Key Components

### AI Bot System
- 8 unique AI bots with different strategies
- Risk levels: Low, Medium, High
- Performance metrics: Accuracy, 5-minute returns, win rate
- Transparent holdings display

### Reward System
- Point-based virtual currency
- Win multipliers based on bot risk:
  - Low risk: 1.2x
  - Medium risk: 1.3x
  - High risk: 1.5x
- Experience points and leveling system
- Badge and achievement unlocking

### Game Mechanics
- 5-second simulated market movements
- Win/loss determined by bot accuracy
- Streak tracking and bonuses
- Daily quest system

## Mock Data

All data in this prototype is simulated for demonstration purposes:
- AI bot predictions are randomly generated
- Market data uses mock time-series
- User statistics are for demo only
- No real trading or financial transactions

## Future Enhancements

- [ ] Real-time WebSocket integration
- [ ] Group betting and social features
- [ ] More game modes (leveling adventure, themed challenges)
- [ ] Backend API integration
- [ ] User authentication
- [ ] Mobile app version
- [ ] Advanced analytics dashboard

## Security & Legal Notice

⚠️ **Important**: This is a prototype for demonstration purposes only.

- No real money or cryptocurrency is involved
- All trading is simulated with virtual points
- Not intended for actual financial predictions
- Complies with regulations by using virtual currency only

## Contributing

This is a prototype project. Contributions, issues, and feature requests are welcome!

## License

This project is for educational and demonstration purposes.

---

Built with ❤️ using React and Tailwind CSS
