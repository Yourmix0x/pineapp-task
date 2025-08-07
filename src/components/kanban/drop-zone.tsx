import { useDrop } from "react-dnd";
import { cn } from "../../utils/cn";

interface DropZoneProps {
  columnId: string;
  index: number;
  onDrop: (
    draggedId: string,
    fromColumnId: string,
    toColumnId: string,
    toIndex: number
  ) => void;
}

const ITEM_TYPE = "TASK";

export function DropZone({ columnId, index, onDrop }: DropZoneProps) {
  const [{ isOver }, drop] = useDrop({
    accept: ITEM_TYPE,
    drop: (item: { id: string; columnId: string }) => {
      onDrop(item.id, item.columnId, columnId, index);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop as any}
      className={cn(
        "h-2 transition-all duration-200 rounded",
        isOver ? "bg-blue-200 dark:bg-blue-800 h-8" : "h-2"
      )}
    />
  );
}
