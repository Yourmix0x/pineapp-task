import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/cn";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

interface AddCardFormProps {
  onAddTask: (title: string, description: string) => void;
}

export function AddCardForm({ onAddTask }: AddCardFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && description.trim() && !isSubmitting) {
      setIsSubmitting(true);

      await new Promise((resolve) => setTimeout(resolve, 200));

      onAddTask(title.trim(), description.trim());
      setTitle("");
      setDescription("");
      setIsSubmitting(false);
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <motion.button
        onClick={() => setIsOpen(true)}
        className={cn(
          "w-full p-4 text-left text-gray-500 dark:text-gray-400",
          "bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed",
          "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500",
          "hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        )}
        whileHover={{
          scale: 1.02,
          borderColor: "rgb(156 163 175)", // gray-400
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 1 }}
        >
          <motion.span
            className="text-lg"
            animate={{ rotate: [0, 90, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            +
          </motion.span>
          <span>Add card</span>
        </motion.div>
      </motion.button>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="add-form"
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Input
              placeholder="Card title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Textarea
              placeholder="Card description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </motion.div>

          <motion.div
            className="flex gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!title.trim() || !description.trim() || isSubmitting}
            >
              <motion.span
                initial={{ scale: 1 }}
                whileTap={{ scale: 0.95 }}
                animate={isSubmitting ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {isSubmitting ? "Adding..." : "Add card"}
              </motion.span>
            </Button>
            <Button
              type="button"
              onClick={handleCancel}
              variant="secondary"
              size="sm"
              disabled={isSubmitting}
            >
              <motion.span initial={{ scale: 1 }} whileTap={{ scale: 0.95 }}>
                Cancel
              </motion.span>
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </AnimatePresence>
  );
}
