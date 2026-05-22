import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUp, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";

export default function Footer() {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Your social media links
  const socialLinks = [
    { 
      Icon: FiGithub, 
      href: "https://github.com/tamilanr41/", 
      label: "GitHub",
      color: "#ffffff"
    },
    { 
      Icon: FiLinkedin, 
      href: "https://www.linkedin.com/in/tamilan-r-a76773289", 
      label: "LinkedIn",
      color: "#0A66C2"
    },
    { 
      Icon: FiInstagram, 
      href: "https://www.instagram.com/__.tamizhan__", 
      label: "Instagram",
      color: "#E4405F"
    },
  ];

  return (
    <footer className="relative border-t border-white/5 py-10 overflow-hidden">
      {/* Subtle glow effect */}
      <div 
        className="absolute inset-0 opacity-30 blur-3xl"
        style={{ background: "var(--neon-purple)" }}
      />
      
      <div className="container relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Tamilan R — crafted with ⚡ & React
        </p>
        
        <div className="flex items-center gap-3">
          {socialLinks.map(({ Icon, href, label, color }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid h-9 w-9 place-items-center rounded-lg border border-white/10 transition-all duration-300 hover:scale-110 hover:border-[var(--neon-purple)]"
              aria-label={label}
            >
              <Icon 
                size={14} 
                className="transition-colors duration-300 group-hover:text-[var(--neon-cyan)]" 
              />
              
              {/* Tooltip on hover */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-black/80 px-2 py-1 text-[10px] opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Scroll to top button */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollTop}
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full text-white shadow-[0_0_30px_var(--neon-purple)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_40px_var(--neon-purple)]"
            style={{
              background: "linear-gradient(135deg, var(--neon-blue), var(--neon-purple))",
            }}
            aria-label="Scroll to top"
          >
            <FiArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}