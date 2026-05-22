import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiInstagram, FiDownload, FiArrowRight, FiMail } from "react-icons/fi";
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTailwindcss, SiJavascript, SiGit,
} from "react-icons/si";
import ParticleField from "@/components/ParticleField";
import resumePDF from "@/assets/Tamilan-resume1.pdf"; // Import your resume from assets

const floatingIcons = [
  { Icon: SiReact, color: "#61DAFB", x: "5%", y: "20%", delay: 0 },
  { Icon: SiNodedotjs, color: "#8CC84B", x: "92%", y: "18%", delay: 0.5 },
  { Icon: SiMongodb, color: "#4DB33D", x: "10%", y: "75%", delay: 1 },
  { Icon: SiExpress, color: "#ffffff", x: "88%", y: "70%", delay: 1.5 },
  { Icon: SiTailwindcss, color: "#38BDF8", x: "8%", y: "45%", delay: 2 },
  { Icon: SiJavascript, color: "#F7DF1E", x: "90%", y: "45%", delay: 2.5 },
];

export default function Hero() {
  // Function to handle resume download from assets
  const handleResumeDownload = () => {
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Tamilan_R_Resume.pdf'; // Download with this filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <ParticleField count={50} />

      {/* Glow orbs */}
      <div
        className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full opacity-50 blur-3xl"
        style={{ background: "var(--neon-blue)" }}
      />
      <div
        className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--neon-purple)" }}
      />

      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, color, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + delay * 0.3, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut" }}
            className="grid h-14 w-14 place-items-center rounded-2xl glass-card"
          >
            <Icon size={28} color={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
          </motion.div>
        </motion.div>
      ))}

      <div className="container relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--neon-purple)]/30 bg-white/5 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--neon-cyan)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--neon-cyan)]" />
          </span>
          Available for projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
        >
          <span className="block text-foreground">Hi, I'm</span>
          <span className="neon-text neon-glow">Tamilan R</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 font-mono text-xl text-muted-foreground md:text-2xl"
        >
          <span>&gt; </span>
          <TypeAnimation
            sequence={[
              "Full Stack Developer", 2000,
              "MERN Specialist", 2000,
              "UI Craftsman", 2000,
              "Problem Solver", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)] bg-clip-text text-transparent"
          />
          <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[var(--neon-purple)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl text-base text-muted-foreground"
        >
          I design and build cinematic web experiences that feel as good as they look —
          from idea to production-ready interface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects" className="btn-neon">
            View Projects <FiArrowRight />
          </a>
          <button onClick={handleResumeDownload} className="btn-ghost-neon cursor-pointer">
            <FiDownload /> Download Resume
          </button>
          <a href="#contact" className="btn-ghost-neon">
            <FiMail /> Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <SocialIcon 
            Icon={FiGithub} 
            href="https://github.com/tamilanr41/" 
            label="GitHub" 
          />
          <SocialIcon 
            Icon={FiLinkedin} 
            href="https://www.linkedin.com/in/tamilan-r-a76773289" 
            label="LinkedIn" 
          />
          <SocialIcon 
            Icon={FiInstagram} 
            href="https://www.instagram.com/__.tamizhan__" 
            label="Instagram" 
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-muted-foreground"
      >
        ↓ SCROLL ↓
      </motion.div>
    </section>
  );
}

// Social Icon Component
function SocialIcon({ Icon, href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative grid h-11 w-11 place-items-center rounded-xl glass transition-all duration-300 hover:border-[var(--neon-purple)]/60 hover:shadow-[0_0_25px_var(--neon-purple)] hover:scale-110"
      aria-label={label}
    >
      <Icon size={18} className="transition-colors group-hover:text-[var(--neon-cyan)]" />
      
      {/* Tooltip */}
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-black/80 px-2 py-1 text-[10px] opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20">
        {label}
      </span>
    </a>
  );
}