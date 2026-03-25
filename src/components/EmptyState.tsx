import type { FC } from "react";
import { motion } from "framer-motion";
import { SearchX } from "lucide-react";

interface EmptyStateProps {
  message?: string;
}

const EmptyState: FC<EmptyStateProps> = ({
  message = "Search our private gallery for your favorites.",
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center gap-6 py-24 text-center"
  >
    <div className="p-6 rounded-full bg-surface-container-low border border-surface-container-high text-primary/80">
      <SearchX size={48} strokeWidth={1} />
    </div>
    <div className="flex flex-col items-center gap-2">
      <p className="font-serif text-on-surface text-2xl tracking-tighter">
        No Culinary Matches Found
      </p>
      <p className="font-sans text-on-surface-variant font-light max-w-md">
        {message}
      </p>
    </div>
  </motion.div>
);

export default EmptyState;
