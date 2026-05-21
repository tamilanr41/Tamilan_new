import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticleField from "./ParticleField";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(() => {
            setDone(true);
            setTimeout(() => onComplete?.(), 800);
          }, 500);
          return 100;
        }
        return p + Math.random() * 6 + 2;
      });
    }, 80);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "var(--gradient-hero)" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <ParticleField count={60} />

          {/* Outer glow ring */}
          <motion.div
            className="absolute h-[500px] w-[500px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.7 0.27 295 / 0.3), transparent 70%)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex flex-col items-center gap-12">
            {/* Tamil text with cinematic glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <motion.h1
                className="neon-text neon-glow text-7xl font-bold tracking-wider md:text-9xl"
                style={{ fontFamily: "var(--font-display)" }}
                animate={{
                  textShadow: [
                    "0 0 20px oklch(0.7 0.27 295 / 0.6), 0 0 40px oklch(0.7 0.25 250 / 0.4)",
                    "0 0 40px oklch(0.7 0.27 295 / 0.9), 0 0 80px oklch(0.7 0.25 250 / 0.6)",
                    "0 0 20px oklch(0.7 0.27 295 / 0.6), 0 0 40px oklch(0.7 0.25 250 / 0.4)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                தமிழன்
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-4 text-sm font-mono uppercase tracking-[0.5em] text-muted-foreground"
              >
                Tamilan R
              </motion.p>
            </motion.div>

            {/* Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex w-72 flex-col gap-3"
            >
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--neon-cyan), var(--neon-blue), var(--neon-purple), var(--neon-pink))",
                    boxShadow: "0 0 20px var(--neon-purple)",
                  }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between font-mono text-xs text-muted-foreground">
                <span>INITIALIZING</span>
                <span>{Math.floor(Math.min(progress, 100))}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
