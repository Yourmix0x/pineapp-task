import { getStoredKanban, setStoredKanban } from "../lib/storage/local-storage";
import { KANBAN_STORAGE_KEY } from "../config/constants";
import type { KanbanBoard } from "../types/kanban.types";
import { useState, useEffect, useCallback, useRef } from "react";

const defaultBoard: KanbanBoard = {
  columns: [
    {
      id: "todo",
      title: "To Do",
      tasks: [
        {
          id: "1",
          title: "Task 1",
          description: "This is the first task",
        },
        {
          id: "2",
          title: "Task 2",
          description: "Summary of task 2",
        },
        {
          id: "3",
          title: "Task 3",
          description: "Task 3",
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      tasks: [
        {
          id: "4",
          title: "Task 4",
          description: "This is the fourth task",
        },
        {
          id: "5",
          title: "Task 5",
          description: "Task 5",
        },
      ],
    },
    {
      id: "done",
      title: "Done",
      tasks: [
        {
          id: "6",
          title: "Task 6",
          description: "This is the sixth task",
        },
        {
          id: "7",
          title: "Task 7",
          description: "Details of the seventh task",
        },
      ],
    },
  ],
};

export function useKanbanBoard() {
  const [board, setBoard] = useState<KanbanBoard>(() => {
    const stored = getStoredKanban(KANBAN_STORAGE_KEY, null);
    return stored || defaultBoard;
  });

  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    // Use a timeout to ensure we only save after React has settled
    const timeoutId = setTimeout(() => {
      if (mounted.current) {
        setStoredKanban(KANBAN_STORAGE_KEY, board);
      }
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [board]);

  const moveTask = useCallback(
    (
      taskId: string,
      fromColumnId: string,
      toColumnId: string,
      newIndex: number
    ) => {
      setBoard((prevBoard) => {
        const newBoard = { ...prevBoard };
        const columns = [...newBoard.columns];

        const fromColumn = columns.find((col) => col.id === fromColumnId);
        const toColumn = columns.find((col) => col.id === toColumnId);

        if (!fromColumn || !toColumn) return prevBoard;

        const taskIndex = fromColumn.tasks.findIndex(
          (task) => task.id === taskId
        );
        if (taskIndex === -1) return prevBoard;

        const [task] = fromColumn.tasks.splice(taskIndex, 1);
        toColumn.tasks.splice(newIndex, 0, task);

        return { ...newBoard, columns };
      });
    },
    []
  );

  const addTask = useCallback(
    (columnId: string, title: string, description: string) => {
      const newTask = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        title,
        description,
      };

      setBoard((prevBoard) => {
        const newBoard = { ...prevBoard };
        const columns = [...newBoard.columns];
        const column = columns.find((col) => col.id === columnId);

        if (column) {
          column.tasks = [...column.tasks, newTask];
        }

        return { ...newBoard, columns };
      });
    },
    []
  );

  const editTask = useCallback(
    (updatedTask: { id: string; title: string; description: string }) => {
      setBoard((prevBoard) => {
        const newBoard = { ...prevBoard };
        const columns = [...newBoard.columns];

        for (const column of columns) {
          const taskIndex = column.tasks.findIndex(
            (task) => task.id === updatedTask.id
          );
          if (taskIndex !== -1) {
            column.tasks[taskIndex] = updatedTask;
            break;
          }
        }

        return { ...newBoard, columns };
      });
    },
    []
  );

  const deleteTask = useCallback((taskId: string) => {
    setBoard((prevBoard) => {
      const newBoard = { ...prevBoard };
      const columns = [...newBoard.columns];

      for (const column of columns) {
        const taskIndex = column.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex !== -1) {
          column.tasks.splice(taskIndex, 1);
          break;
        }
      }

      return { ...newBoard, columns };
    });
  }, []);

  return {
    board,
    moveTask,
    addTask,
    editTask,
    deleteTask,
  };
}
