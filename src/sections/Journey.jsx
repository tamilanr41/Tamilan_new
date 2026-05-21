import { motion } from "framer-motion";
import { timeline } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 overflow-hidden">
      <div className="container mx-auto max-w-5xl px-4">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--neon-cyan)]">
            04 / Experience
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            The <span className="neon-text">journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          
          {/* Center Line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent, var(--neon-blue), var(--neon-purple), transparent)",
            }}
          />

          <div className="space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                }}
                className={`relative flex items-center ${
                  i % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                
                {/* Dot */}
                <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative h-4 w-4">
                    <div
                      className="absolute inset-0 rounded-full animate-pulse-glow"
                      style={{
                        background: "var(--neon-purple)",
                        boxShadow: "0 0 15px var(--neon-purple)",
                      }}
                    />

                    <div className="absolute inset-[3px] rounded-full bg-background" />
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`w-[42%] ${
                    i % 2 === 0
                      ? "pr-4 text-right"
                      : "pl-4 text-left"
                  }`}
                >
                  <div className="glass-card p-4 md:p-5">
                    
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--neon-cyan)]">
                      {t.year}
                    </span>

                    <h3 className="mt-1 text-sm font-semibold md:text-lg">
                      {t.title}
                    </h3>

                    <p className="text-[10px] md:text-xs text-[var(--neon-purple)]">
                      {t.org}
                    </p>

                    <p className="mt-2 line-clamp-3 text-[10px] leading-relaxed text-muted-foreground md:text-xs">
                      {t.description}
                    </p>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
} 