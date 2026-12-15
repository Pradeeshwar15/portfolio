import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loader"
          style={{ pointerEvents: 'none' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
        >
          <div id="loader-center">
            <svg id="loader-ring-svg" viewBox="0 0 176 176" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="35%" stopColor="#00f3ff" />
                  <stop offset="65%" stopColor="#00ff94" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
              <circle className="ring-track" cx="88" cy="88" r="80" />
              <circle className="ring-fill" cx="88" cy="88" r="80" />
            </svg>
            <div id="loader-img-wrap">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                onError={(e) => {
                  e.currentTarget.src = PROFILE.avatarFallback;
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
