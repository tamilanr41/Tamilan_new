import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div
        className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 opacity-30 blur-3xl"
        style={{ background: "var(--neon-blue)" }}
      />
      <div className="container relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-[var(--neon-cyan)]">
            02 / Skills
          </p>
          <h2 className="text-4xl font-bold md:text-6xl">
            My <span className="neon-text">arsenal</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-7"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-semibold">{category}</h3>
                <span className="font-mono text-xs text-muted-foreground">
                  0{idx + 1}
                </span>
              </div>
              <div className="space-y-5">
                {items.map((s, i) => (
                  <div key={s.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {s.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-blue), var(--neon-purple))",
                          boxShadow: "0 0 12px var(--neon-purple)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
