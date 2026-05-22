import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram, FiMessageCircle } from "react-icons/fi";

function Field({ label, type = "text", as = "input", name, value, onChange, required = false }) {
  const Tag = as;
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {label} {required && <span className="text-[var(--neon-purple)]">*</span>}
      </span>
      <div className="group relative">
        <Tag
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          rows={as === "textarea" ? 5 : undefined}
          required={required}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[var(--neon-purple)] focus:bg-white/[0.05] focus:shadow-[0_0_25px_oklch(0.7_0.27_295/0.3)]"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-focus-within:opacity-100"
          style={{
            background: "linear-gradient(90deg, transparent, oklch(0.7 0.27 295 / 0.1), transparent)",
          }}
        />
      </div>
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.name || !form.email || !form.message) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call - Replace with your actual backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Your actual contact details
  const emailAddress = "tamilanr41@gmail.com";
  const whatsappNumber = "916374107900"; // Format: country code (91) + number without +
  const whatsappMessage = encodeURIComponent("Hi Tamilan! I'm interested in working with you.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  
  const socialLinks = {
    github: "https://github.com/tamilanr41/",
    linkedin: "https://www.linkedin.com/in/tamilan-r-a76773289",
    instagram: "https://www.instagram.com/__.tamizhan__"
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-30 blur-3xl"
        style={{ background: "var(--neon-purple)" }}
      />
      <div className="container relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-[var(--neon-cyan)]">
            05 / Contact
          </p>
          <h2 className="text-4xl font-bold md:text-6xl">
            Let's build something <span className="neon-text">unreal</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Got a project, an idea, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-5">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="glass-card h-full space-y-6 p-7">
              <div>
                <FiMail className="mb-2 text-[var(--neon-cyan)]" size={22} />
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Email
                </p>
                <a 
                  href={`mailto:${emailAddress}`} 
                  className="text-sm transition-colors hover:text-[var(--neon-cyan)] break-all"
                >
                  {emailAddress}
                </a>
              </div>
              
              <div>
                <FiMessageCircle className="mb-2 text-[#25D366]" size={22} />
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  WhatsApp
                </p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-[#25D366] inline-flex items-center gap-1"
                >
                  +91 6374107900 →
                </a>
              </div>
              
              <div>
                <FiMapPin className="mb-2 text-[var(--neon-purple)]" size={22} />
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Location
                </p>
                <p className="text-sm">Tamil Nadu, India</p>
              </div>
              
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Find me on
                </p>
                <div className="flex gap-3">
                  <SocialLink href={socialLinks.github} icon={FiGithub} label="GitHub" />
                  <SocialLink href={socialLinks.linkedin} icon={FiLinkedin} label="LinkedIn" />
                  <SocialLink href={socialLinks.instagram} icon={FiInstagram} label="Instagram" />
                  <SocialLink href={whatsappLink} icon={FiMessageCircle} label="WhatsApp" whatsapp />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-5 p-7 md:col-span-3"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field 
                label="Your Name" 
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                required 
              />
              <Field 
                label="Your Email" 
                type="email" 
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                required 
              />
            </div>
            <Field 
              label="Message" 
              as="textarea" 
              name="message" 
              value={form.message} 
              onChange={handleChange} 
              required 
            />
            
            {/* WhatsApp CTA Button */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 py-3 text-sm font-medium text-[#25D366] transition-all duration-300 hover:bg-[#25D366] hover:text-white hover:shadow-[0_0_20px_#25D366]"
            >
              <FiMessageCircle size={18} />
              Chat on WhatsApp
            </a>
            
            <button 
              type="submit" 
              className="btn-neon w-full inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Sending..."
              ) : sent ? (
                "Message sent ✨"
              ) : (
                <>
                  Send Message <FiSend />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

// Social Link component with tooltip
function SocialLink({ href, icon: Icon, label, whatsapp = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:scale-110 ${
        whatsapp 
          ? "hover:border-[#25D366] hover:shadow-[0_0_20px_#25D366]" 
          : "hover:border-[var(--neon-purple)] hover:shadow-[0_0_20px_var(--neon-purple)]"
      }`}
      aria-label={label}
    >
      <Icon size={16} className={whatsapp ? "group-hover:text-[#25D366]" : "group-hover:text-[var(--neon-cyan)]"} />
      
      {/* Tooltip */}
      <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-black/80 px-2 py-1 text-[10px] opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}