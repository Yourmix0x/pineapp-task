import { KanbanBoard } from "./components/kanban-board";
import { Header } from "./components/global/header";
import { Animation } from "./components/global/animation";

export default function App() {
  return (
    <Animation>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
        <div className="container mx-auto">
          <Header />
          <KanbanBoard />
        </div>
      </div>
    </Animation>
  );
}
