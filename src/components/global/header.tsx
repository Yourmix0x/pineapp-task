import { ThemeToggle } from "./theme-toggle";

const Header = () => {
  return (
    <div className="flex justify-between items-center p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        Task Manager
      </h1>
      <ThemeToggle />
    </div>
  );
};

export { Header };
