import type { FC } from "react";
import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

const sizeMap = { sm: "h-6 w-6", md: "h-10 w-10", lg: "h-16 w-16" };
const borderMap = { sm: "border-2", md: "border-3", lg: "border-4" };

const LoadingSpinner: FC<LoadingSpinnerProps> = ({ size = "md", message }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col justify-center items-center gap-6 py-24"
  >
    <div
      className={`animate-spin rounded-full ${sizeMap[size]} ${borderMap[size]} border-surface-container-high border-t-primary`}
    />
    {message && (
      <p className="font-sans font-light tracking-widest uppercase text-on-surface-variant text-xs">
        {message}
      </p>
    )}
  </motion.div>
);

export default LoadingSpinner;
