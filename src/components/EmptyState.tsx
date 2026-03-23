import type { FC } from 'react';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

const EmptyState: FC<EmptyStateProps> = ({
  message = 'Search for your favorite recipes above!',
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center gap-4 py-20 text-center"
  >
    <img
      src="https://cdn.jsdelivr.net/npm/@undraw/illustrations@1.0.0/svg/cooking.svg"
      alt="Empty plate"
      className="opacity-60 w-32 h-32"
      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
    />
    <div className="flex items-center gap-2 text-muted-teal">
      <SearchX size={20} />
      <p className="font-medium text-lg">{message}</p>
    </div>
  </motion.div>
);

export default EmptyState;
