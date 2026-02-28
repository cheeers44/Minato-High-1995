import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

interface SecretTextProps {
  text: string;
  secret: string;
  className?: string;
}

export default function SecretText({ text, secret, className }: SecretTextProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span 
      className={cn("relative inline-block cursor-help group", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={cn("transition-opacity duration-300 decoration-dotted underline decoration-slate-300 underline-offset-4", isHovered ? "opacity-0" : "opacity-100")}>
        {text}
      </span>
      
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute inset-0 text-blue-600 font-k-hand text-xl"
          >
            {secret}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
