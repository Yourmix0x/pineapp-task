import { useKanbanBoard } from "../hooks/useKanbanBoard";
import type { Task } from "../types/kanban.types";
import { useState, useMemo, useEffect, useRef } from "react";
import { useDrop } from "react-dnd";
import { motion } from "framer-motion";
import { TaskCard } from "./kanban/task-card";
import { AddCardForm } from "./kanban/add-card-form";
import { EditCardModal } from "./kanban/edit-card-modal";
import { DropZone } from "./kanban/drop-zone";
import { Input } from "./ui/input";
import { cn } from "../utils/cn";
import Glow from "./global/glow";

const ITEM_TYPE = "TASK";

export function KanbanBoard() {
  const { board, moveTask, addTask, editTask, deleteTask } = useKanbanBoard();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut to focus search (Ctrl/Cmd + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // ESC to clear search
      if (e.key === "Escape" && searchTerm) {
        setSearchTerm("");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [searchTerm]);

  // Filter tasks based on search term
  const filteredBoard = useMemo(() => {
    if (!searchTerm.trim()) {
      return board;
    }

    const searchLower = searchTerm.toLowerCase();
    return {
      ...board,
      columns: board.columns.map((column) => ({
        ...column,
        tasks: column.tasks.filter(
          (task) =>
            task.title.toLowerCase().includes(searchLower) ||
            task.description.toLowerCase().includes(searchLower)
        ),
      })),
    };
  }, [board, searchTerm]);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const handleSaveTask = (updatedTask: Task) => {
    editTask(updatedTask);
    setEditingTask(null);
  };

  const handleCloseEdit = () => {
    setEditingTask(null);
  };

  return (
    <>
      <div className="p-6">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <Input
              ref={searchInputRef}
              type="text"
              placeholder="Search tasks... (Ctrl+K)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
          {searchTerm && (
            <motion.p
              className="mt-2 text-sm text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {filteredBoard.columns.reduce(
                (total, col) => total + col.tasks.length,
                0
              )}{" "}
              result(s) found for "{searchTerm}"
            </motion.p>
          )}
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {filteredBoard.columns.map((column) => {
            const [{ isOver }, drop] = useDrop({
              accept: ITEM_TYPE,
              drop: (item: { id: string; columnId: string }, monitor) => {
                if (monitor.didDrop()) return;
                
                // If dropping on column but not on a specific drop zone, add to end
                if (item.columnId !== column.id) {
                  moveTask(
                    item.id,
                    item.columnId,
                    column.id,
                    column.tasks.length
                  );
                }
              },
              collect: (monitor) => ({
                isOver: monitor.isOver({ shallow: true }),
              }),
            });

            const handleTaskDrop = (draggedId: string, fromColumnId: string, toColumnId: string, toIndex: number) => {
              moveTask(draggedId, fromColumnId, toColumnId, toIndex);
            };

            return (
              <Glow key={column.id}>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[500px] w-80 flex-shrink-0">
                  <h2 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-4">
                    {column.title}
                  </h2>

                  <div
                    ref={drop as any}
                    className={cn(
                      "min-h-[400px] transition-colors",
                      isOver && "bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                    )}
                  >
                    {column.tasks.length === 0 && searchTerm ? (
                      <motion.div
                        className="flex items-center justify-center h-32 text-gray-500 dark:text-gray-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="text-center">
                          <svg
                            className="mx-auto h-8 w-8 mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.87 0-5.43 1.512-6.84 3.895L7 21h10l1.84-2.105A7.962 7.962 0 0120 13.291V12a8 8 0 10-16 0v1.291z"
                            />
                          </svg>
                          <p className="text-sm">No tasks found</p>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="space-y-1">
                        {/* Drop zone at the top */}
                        <DropZone 
                          columnId={column.id} 
                          index={0} 
                          onDrop={handleTaskDrop} 
                        />
                        
                        {column.tasks.map((task, index) => (
                          <div key={task.id}>
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <TaskCard
                                task={task}
                                columnId={column.id}
                                onEdit={handleEditTask}
                                onDelete={deleteTask}
                              />
                            </motion.div>
                            
                            {/* Drop zone after each task */}
                            <DropZone 
                              columnId={column.id} 
                              index={index + 1} 
                              onDrop={handleTaskDrop} 
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {!searchTerm && (
                      <div className="mt-4">
                        <AddCardForm
                          onAddTask={(title: string, description: string) =>
                            addTask(column.id, title, description)
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              </Glow>
            );
          })}
        </div>
      </div>

      {editingTask && (
        <EditCardModal
          task={editingTask}
          isOpen={!!editingTask}
          onClose={handleCloseEdit}
          onSave={handleSaveTask}
        />
      )}
    </>
  );
}
