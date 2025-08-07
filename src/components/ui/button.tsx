import { cn } from "../../utils/cn";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800",
          "disabled:opacity-50 disabled:pointer-events-none",

          variant === "primary" && [
            "bg-blue-500 hover:bg-blue-600 text-white",
            "focus:ring-blue-500",
          ],
          variant === "secondary" && [
            "bg-gray-100 hover:bg-gray-200 text-gray-700",
            "dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300",
            "focus:ring-gray-500",
          ],
          variant === "ghost" && [
            "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300",
            "focus:ring-gray-500",
          ],

          size === "sm" && "px-3 py-1.5 text-sm",
          size === "md" && "px-4 py-2 text-sm",
          size === "lg" && "px-6 py-3 text-base",

          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
