import type { FC } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState: FC<ErrorStateProps> = ({
  message = 'Something went wrong. Please try again.',
  onRetry,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center gap-4 py-20 text-center"
  >
    <img
      src="https://cdn.jsdelivr.net/npm/@undraw/illustrations@1.0.0/svg/warning.svg"
      alt="Error illustration"
      className="opacity-60 w-32 h-32"
      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
    />
    <div className="flex items-center gap-2 text-red-500">
      <AlertTriangle size={20} />
      <p className="font-medium text-lg">{message}</p>
    </div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 bg-cerulean hover:bg-dark-teal shadow px-5 py-2 rounded-xl font-semibold text-white transition"
      >
        <RefreshCw size={16} />
        Retry
      </button>
    )}
  </motion.div>
);

export default ErrorState;
