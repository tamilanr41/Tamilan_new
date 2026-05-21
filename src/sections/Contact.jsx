import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";

function Field({ label, type = "text", as = "input", name, value, onChange }) {
  const Tag = as;
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <div className="group relative">
        <Tag
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          rows={as === "textarea" ? 5 : undefined}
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

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-32">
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
                <a href="mailto:hello@tamilan.dev" className="text-sm hover:text-[var(--neon-cyan)]">
                  hello@tamilan.dev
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
                  {[FiGithub, FiLinkedin, FiInstagram].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition hover:border-[var(--neon-purple)] hover:shadow-[0_0_20px_var(--neon-purple)]"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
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
              <Field label="Your Name" name="name" value={form.name} onChange={handleChange} />
              <Field label="Your Email" type="email" name="email" value={form.email} onChange={handleChange} />
            </div>
            <Field label="Message" as="textarea" name="message" value={form.message} onChange={handleChange} />
            <button type="submit" className="btn-neon w-full">
              {sent ? "Message sent ✨" : <>Send Message <FiSend /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
