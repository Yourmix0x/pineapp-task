# Task: Drag-and-Drop Kanban Board

A modern, responsive drag-and-drop Kanban board built with React, TypeScript, and TailwindCSS. Features smooth animations, dark mode, search functionality, and complete task management capabilities.

## ✨ Features

### 🎯 Core Requirements ✅

- **Three-column layout**: To Do, In Progress, Done
- **Task management**: Add new cards to any column
- **Drag & drop**: Move cards between columns and reorder within columns
- **Persistent storage**: Board state saved to localStorage (no external state management)
- **React + TailwindCSS**: Built with required technologies only

### 🚀 Bonus Features Implemented ✅

- **Edit/Delete functionality**: Full CRUD operations on tasks
- **Light/Dark mode toggle**: Seamless theme switching
- **Mobile responsive**: Horizontal scrolling and touch-friendly design
- **Search functionality**: Filter tasks by title or description
- **Smooth animations**: Framer Motion for premium UX
- **Keyboard shortcuts**: Ctrl+K to focus search, ESC to clear

### 🎨 Advanced Enhancements

- **Visual drop zones**: Clear indicators for precise task placement
- **Loading states**: Smooth form submissions with feedback
- **Error boundaries**: Graceful error handling
- **Accessibility**: ARIA labels, keyboard navigation, focus management
- **Performance optimized**: Memoization and efficient re-renders

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd pineapp-task

# Install dependencies
npm install

# Start development server
npm run dev
```

### 🔧 Development Configuration

**Important**: For optimal development experience, you may want to disable React StrictMode to prevent double-rendering effects that can cause duplicate localStorage saves.

To disable StrictMode:

1. Open `src/main.tsx`
2. Remove `<StrictMode>` wrapper around `<App />`

```tsx
// Before (with StrictMode)
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// After (without StrictMode)
createRoot(document.getElementById("root")!).render(<App />);
```

**Note**: StrictMode is beneficial for catching bugs and is only active in development. This change is optional and only affects development experience.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── global/          # Shared components
│   │   ├── header.tsx   # App header with theme toggle
│   │   ├── glow.tsx     # Hover effect wrapper
│   │   └── theme-toggle.tsx
│   ├── kanban/          # Kanban-specific components
│   │   ├── kanban-board.tsx
│   │   ├── task-card.tsx
│   │   ├── add-card-form.tsx
│   │   ├── edit-card-modal.tsx
│   │   └── drop-zone.tsx
│   └── ui/              # Reusable UI components
│       ├── button.tsx
│       ├── input.tsx
│       ├── textarea.tsx
│       └── modal.tsx
├── hooks/               # Custom React hooks
│   ├── useKanbanBoard.ts
│   ├── useTheme.ts
│   └── useLocalStorageState.ts
├── types/               # TypeScript definitions
│   └── kanban.types.ts
├── lib/                 # Utilities and libraries
│   └── storage/
├── providers/           # React context providers
└── utils/               # Helper functions
```

## 🎮 Usage

### Basic Operations

- **Add tasks**: Click "+ Add card" in any column
- **Edit tasks**: Click the edit icon (✏️) on any task
- **Delete tasks**: Click the delete icon (🗑️) on any task
- **Move tasks**: Drag and drop between columns or reorder within columns

### Advanced Features

- **Search**: Use the search bar or press `Ctrl+K` (Cmd+K on Mac)
- **Theme toggle**: Click the theme button in the header
- **Precise dropping**: Use the blue drop zones for exact positioning

## 🛠️ Technologies Used

- **React 18** - Component library
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **React DnD** - Drag and drop functionality
- **Vite** - Build tool and dev server

## 🎯 Key Decisions & Assumptions

### Architecture Decisions

- **Custom hooks**: Separated business logic from UI components
- **TypeScript**: Ensured type safety throughout the application
- **Modular structure**: Organized components by feature for maintainability
- **localStorage**: Direct browser storage without external state management

### UX Decisions

- **Visual drop zones**: Added clear indicators for where tasks will be placed
- **Keyboard shortcuts**: Improved accessibility for power users
- **Mobile-first**: Ensured touch-friendly interactions on all devices
- **Progressive enhancement**: Core functionality works, animations enhance

### Performance Considerations

- **React.memo**: Prevented unnecessary re-renders of task cards
- **useCallback**: Stabilized function references for better performance
- **Efficient filtering**: Used useMemo for search functionality
- **Optimistic updates**: Immediate UI feedback before persistence

## 🌟 Standout Features

1. **Professional animations** - Smooth, purpose-driven micro-interactions
2. **Advanced drag & drop** - Precise positioning with visual feedback
3. **Comprehensive search** - Real-time filtering with keyboard shortcuts
4. **Accessibility first** - ARIA labels, focus management, keyboard navigation
5. **Mobile optimization** - Touch-friendly with responsive design
6. **Developer experience** - TypeScript, organized structure, clear patterns

## 🚀 Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```
