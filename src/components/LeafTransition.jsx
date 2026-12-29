import { motion } from 'framer-motion';
import { useExperience } from '../hooks/useCapabilities';

export function LeafTransition({ children }) {
  const { prefersReducedMotion } = useExperience();

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
