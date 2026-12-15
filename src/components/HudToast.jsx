import { motion, AnimatePresence } from 'framer-motion';

export default function HudToast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          id="hud-toast"
          className="font-mono active"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        >
          <i className="fas fa-check-circle text-emerald" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
