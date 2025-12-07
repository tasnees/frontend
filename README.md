# Qubic Financial Dashboard & Agent Console

A modern, TypeScript-based financial management application built with React, Vite, and Tailwind CSS. Features a comprehensive financial dashboard, interactive AI agent console, Kanban task management, and approval workflow for blockchain automation.

## Features

### 💼 Financial Dashboard
- 📊 **Real-time Stats** - Track balance, PnL, and active alerts
- 🤖 **AI Agent Activity** - Monitor autonomous agent actions with confidence scores
- 🎯 **Goal Tracking** - Visual progress bars for financial goals
- 💳 **Transaction History** - Detailed transaction table with status indicators
- 🌓 **Dark Mode** - Professional dark theme optimized for extended use

### 🤖 Agent Console
- 💬 **Chat Interface** - Natural language interaction with AI agents
- 📋 **Task Management** - Break down strategies into actionable tasks
- 📈 **Market Sentiment** - Real-time analysis with visual charts
- ✅ **Approval System** - Review and approve agent actions before execution
- 🎯 **Active Goals** - Sidebar with quick access to ongoing objectives
- 📱 **Right Panel** - Detailed task information and risk analysis

### 📋 Task Center
- 📊 **Kanban Board** - Visual task management with 4 status columns
- 🔍 **Search & Filter** - Find tasks by name, goal, or status
- 📈 **Task Analytics** - View task counts and progress
- 📝 **Detailed View** - Click tasks to see AI reasoning and execution details
- 🎨 **Status Tracking** - Scheduled, In Progress, Completed, Failed

### ✅ Approvals Center
- 🔐 **Multi-Signature** - Review operations requiring multiple approvals
- ⚠️ **Risk Assessment** - Visual risk indicators (Low, Medium, High)
- 💰 **Gas Estimation** - See blockchain transaction costs
- 📊 **Portfolio Impact** - Visualize effects on asset allocation
- 💬 **AI Rationale** - Understand why the agent recommends actions
- ⚡ **Quick Actions** - Approve, Reject, or Request Modifications

### ⚡ Technical Features
- 🎨 **Modern UI** - Clean, professional design with glassmorphism effects
- 🔤 **Type Safe** - Full TypeScript support for better code quality
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎨 **Tailwind CSS** - Utility-first CSS with custom theme
- 🎭 **Material Symbols** - Google's comprehensive icon library

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework with custom colors
- **Material Symbols** - Google's icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── FinancialDashboard.tsx  # Financial dashboard page
│   │   ├── AgentConsole.tsx        # AI agent chat interface
│   │   ├── TaskCenter.tsx          # Kanban task board
│   │   └── ApprovalsCenter.tsx     # Approval workflow
│   ├── App.tsx                      # Root with page navigation
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
├── index.html                       # HTML template
├── tailwind.config.js              # Tailwind configuration
├── vite.config.ts                  # Vite configuration
└── package.json                    # Dependencies
```

## Pages

### 1. Financial Dashboard
The main dashboard provides an overview of:
- Total balance and 24h PnL
- AI agent activity feed with confidence scores
- Goal progress tracking
- Recent transaction history with status badges

### 2. Agent Console
An interactive chat interface for:
- Sending commands to AI agents
- Receiving market analysis and sentiment scores
- Reviewing and approving trade strategies
- Managing tasks with detailed breakdowns
- Quick actions for common operations

### 3. Task Center
A Kanban-style task management board with:
- Four status columns (Scheduled, In Progress, Completed, Failed)
- Search and filter capabilities
- Task details with AI reasoning
- Risk analysis and execution logs

### 4. Approvals Center
Review and approve sensitive operations:
- Multi-signature approval workflows
- Risk level visualization
- Blockchain transaction preview
- Portfolio impact analysis
- Gas fee estimation

## Navigation

Use the top navigation tabs to switch between:
- **Financial Dashboard** - Overview and stats
- **Agent Console** - AI interaction and tasks
- **Task Center** - Kanban task management
- **Approvals** - Operation approval workflow

## API Integration

The dashboard is configured to proxy API requests to the FastAPI backend:

- Backend URL: `http://localhost:8000`
- API requests to `/api/*` are automatically proxied

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#1152d4',           // Primary blue
  'background-light': '#f6f6f8',
  'background-dark': '#101622',
  'accent-cyan': '#00FFFF',     // Agent console accent
  'accent-magenta': '#D42FCD',
  'text-primary': '#EAEFF4',
  'text-secondary': '#8A94A6',
  'surface-dark': '#181E2C',
}
```

### Adding New Features

1. Create TypeScript interfaces for your data models
2. Add state management with `useState` and `useEffect`
3. Implement UI components using Tailwind CSS classes
4. Connect to backend API endpoints via `/api/*` proxy

## Dark Mode

Dark mode is enabled by default. The application uses the `dark` class on the `<html>` element and includes dark mode variants for all components.

## License

MIT

