import { motion } from "framer-motion";
import profile from "@/assets/profile.png";

const stats = [
  { value: "3+", label: "Years Coding" },
  { value: "20+", label: "Projects" },
  { value: "15+", label: "Technologies" },
  { value: "100%", label: "Passion" },
];

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-[var(--neon-cyan)]">
            01 / About
          </p>
          <h2 className="text-4xl font-bold md:text-6xl">
            The story behind the <span className="neon-text">code</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto"
          >
            <div className="relative h-80 w-80 md:h-96 md:w-96">
              {/* Glow rings */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, var(--neon-blue), var(--neon-purple), var(--neon-pink), var(--neon-blue))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[3px] rounded-full bg-background" />
              <img
                src={profile}
                alt="Tamilan R"
                className="absolute inset-[3px] rounded-full object-cover object-center"
                style={{ width: "calc(100% - 6px)", height: "calc(100% - 6px)" }}
              />
              <div
                className="absolute -inset-6 rounded-full opacity-50 blur-3xl"
                style={{ background: "var(--neon-purple)" }}
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <h3 className="mb-3 text-2xl font-semibold">Hello, world 👋</h3>
              <p className="leading-relaxed text-muted-foreground">
                I'm Tamilan — a full stack developer who finds joy in the details.
                I build fast, accessible web experiences using React, Node.js, and the
                modern JavaScript ecosystem. My focus is on pairing solid engineering
                with interfaces that feel alive.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                When I'm not shipping code, I'm exploring motion design, contributing
                to open source, and learning whatever the web throws at me next.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 text-center"
                >
                  <div className="neon-text text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}