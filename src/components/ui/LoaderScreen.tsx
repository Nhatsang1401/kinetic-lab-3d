import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';

export function LoaderScreen() {
  const { active, progress } = useProgress();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090b] text-white"
        >
          <p className="mb-3 text-xs tracking-[0.35em] text-zinc-400 uppercase">
            Kinetic Lab // Archive 01
          </p>
          <div className="mb-4 text-5xl font-bold tracking-tighter tabular-nums">
            {Math.round(progress)}%
          </div>
          <div className="h-[2px] w-48 overflow-hidden bg-zinc-800">
            <motion.div
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}