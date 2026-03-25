import type { FC } from "react";
import { motion } from "framer-motion";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState: FC<ErrorStateProps> = ({
  message = "An unexpected error occurred during curation.",
  onRetry,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center gap-6 py-24 text-center"
  >
    <div className="p-6 rounded-full bg-surface-container-low border border-error/20 text-error/80">
      <AlertCircle size={48} strokeWidth={1} />
    </div>
    <div className="flex flex-col items-center gap-2">
      <p className="font-serif text-error text-2xl tracking-tighter">
        Curation Unavailable
      </p>
      <p className="font-sans text-on-surface-variant font-light max-w-md">
        {message}
      </p>
    </div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 border border-outline-variant hover:border-primary px-6 py-3 mt-4 text-on-surface hover:text-primary transition-colors uppercase tracking-widest text-xs font-sans font-semibold rounded-sm"
      >
        <RefreshCw size={14} />
        Attempt Recovery
      </button>
    )}
  </motion.div>
);

export default ErrorState;
