import type { Task } from '../../types/kanban.types';
import { useDrag } from 'react-dnd';
import { cn } from '../../utils/cn';

interface TaskCardProps {
  task: Task;
  columnId: string;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
}

const ITEM_TYPE = 'TASK';

export function TaskCard({ task, columnId, onEdit, onDelete }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag({
    type: ITEM_TYPE,
    item: { id: task.id, columnId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag as any}
      className={cn(
        "bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 cursor-move hover:shadow-md transition-shadow",
        isDragging && "opacity-50"
      )}
    >
      <div className="flex justify-between items-start gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
          {task.title}
        </h3>
        {(onEdit || onDelete) && (
          <div className="flex gap-1">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(task);
                }}
                className="text-gray-400 hover:text-blue-500 text-xs p-1"
                aria-label="Edit task"
              >
                ✏️
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(task.id);
                }}
                className="text-gray-400 hover:text-red-500 text-xs p-1"
                aria-label="Delete task"
              >
                🗑️
              </button>
            )}
          </div>
        )}
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        {task.description}
      </p>
    </div>
  );
}
