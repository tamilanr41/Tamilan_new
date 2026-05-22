import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "@/data/portfolio";

const categories = ["All", "Full Stack", "Mobile", "Fintech"]; // Updated categories

function ProjectCard({ p, i }) {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };
  
  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: i * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card group relative overflow-hidden transition-transform duration-300 ease-out will-change-transform"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <span className="absolute right-3 top-3 rounded-full border border-[var(--neon-purple)]/40 bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
          {p.category}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold transition-colors group-hover:text-[var(--neon-cyan)]">
          {p.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a 
            href={p.demo} 
            className="btn-neon flex-1 text-sm inline-flex items-center justify-center gap-2" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FiExternalLink /> Live Demo
          </a>
          <a 
            href={p.github} 
            className="btn-ghost-neon text-sm inline-flex items-center justify-center p-2" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FiGithub size={18} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  
  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col items-center gap-6 text-center"
        >
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-[var(--neon-cyan)]">
              03 / Projects
            </p>
            <h2 className="text-4xl font-bold md:text-6xl">
              Selected <span className="neon-text">work</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full glass p-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-1.5 text-sm transition-all duration-300 ${
                  filter === c
                    ? "bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] text-white shadow-[0_0_20px_var(--neon-purple)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Optional: Show message when no projects */}
        {filtered.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            No projects found in this category
          </div>
        )}
      </div>
    </section>
  );
}