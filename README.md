# App Graph Builder

A modern, interactive React application for visualizing and managing application architectures. Built with a robust tech stack, it provides a canvas to view and configure interconnected service nodes.

## 🚀 Features

- **Interactive Canvas**: Visualize application architectures using a node-based graph.
- **Node Inspection**: Select nodes (e.g., PostgreSQL, Redis, API servers) to inspect their configurations, resource usage (CPU, Memory, Disk), and current status.
- **Mocked Backend**: Seamlessly mock API requests using MSW (Mock Service Worker) for local development and testing.
- **Responsive Layout**: Designed with a responsive interface that works on both desktop and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Graph Visualization**: [React Flow (@xyflow/react)](https://reactflow.dev/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Data Fetching**: [React Query (@tanstack/react-query)](https://tanstack.com/query/latest)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Lucide React](https://lucide.dev/)
- **API Mocking**: [MSW (Mock Service Worker)](https://mswjs.io/)

## 📦 Getting Started

### Prerequisites

Ensure you have Node.js (v18 or higher recommended) installed.

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd app-builder-graph
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

To start the local development server with Vite:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Other Scripts

- `npm run build`: Build the application for production.
- `npm run preview`: Locally preview the production build.
- `npm run lint`: Run ESLint to analyze code quality.
- `npm run typecheck`: Run TypeScript compilation check without emitting files.

## 📂 Project Structure

```
src/
├── components/   # Reusable UI components (Canvas, Inspector, Layout, Apps)
├── hooks/        # Custom React hooks (e.g., useAppGraph, useApps)
├── lib/          # Utility functions
├── mocks/        # MSW setup and mock data
├── store/        # Zustand state management
└── types/        # TypeScript interfaces and types
```

## 💡 Key Decisions

- **Graph Visualization**: Chosen `@xyflow/react` (React Flow) for its robust, customizable, and performant node-based graph rendering capabilities.
- **State Management**: Opted for **Zustand** due to its minimal boilerplate and ease of managing global UI state (like selected nodes, active tabs, and mobile panel visibility).
- **Frontend-First Development**: Integrated **MSW (Mock Service Worker)** to decouple frontend development from backend readiness, allowing for rapid UI iteration with realistic mocked API responses.
- **UI & Styling**: Combined **Tailwind CSS** with **Radix UI** primitives to ensure accessible, unstyled components that can be rapidly customized to match the specific dark-themed aesthetic.

## ⚠️ Known Limitations

- **Transient Data**: All data interactions are currently mocked via MSW. Changes are not persistently saved to a real database and will reset upon page reload.
- **Mobile Experience**: While the layout is responsive and includes a mobile drawer, complex graph manipulations (like drag-and-drop node connections) may be challenging on small touch screens.
- **Authentication**: Currently, there is no real authentication or authorization flow implemented; the app bypasses these for demonstration and development purposes.

## 📝 License

This project is open-source and available under standard MIT practices.
