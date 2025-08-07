export interface Task {
  id: string;
  title: string;
  description: string;
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export interface KanbanBoard {
  columns: Column[];
}

export type ColumnId = "todo" | "in-progress" | "done";
