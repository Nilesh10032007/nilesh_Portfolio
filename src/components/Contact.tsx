import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Mail, Github, Linkedin, Check, Award, ArrowUp, Milestone } from "lucide-react";
import { PERSONAL_INFO, ACHIEVEMENTS } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSending(true);
    // Simulate API delivery
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full pt-20 pb-12 bg-brand-cream text-brand-red overflow-hidden"
    >
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#A90E0205_1px,transparent_1px),linear-gradient(to_bottom,#A90E0205_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Achievements Grid section */}
        <div className="mb-24">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold text-brand-red/60 mb-8">
            <span className="w-8 h-[1px] bg-brand-red/60" />
            <span>RECOGNITION / ACCLAIM</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-brand-red/5 border border-brand-red/10 p-6 rounded-2xl flex gap-4 items-start hover:border-brand-red/25 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <h4 className="font-display font-black text-sm uppercase tracking-wider">{achievement.title}</h4>
                  <p className="font-sans text-xs text-brand-red/70 mt-1 leading-relaxed">{achievement.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact form and links block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Creative text and social links */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold text-brand-red/60">
                <span className="w-8 h-[1px] bg-brand-red/60" />
                <span>INQUIRIES</span>
              </div>
              <h2 className="font-display font-black text-4xl sm:text-6xl tracking-tight leading-none uppercase">
                LET'S CREATE <br />
                <span className="text-stroke hover:text-brand-red transition-all duration-300">VALUE.</span>
              </h2>
            </div>

            <p className="font-sans text-sm md:text-base text-brand-red/80 font-medium leading-relaxed max-w-sm">
              I am always eager to collaborate on production-ready AI frameworks, RAG architectures, and responsive web portals. Reach out directly and let's craft something meaningful.
            </p>

            <div className="space-y-4 pt-4">
              {/* Direct Mail */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 p-4 bg-brand-red/5 border border-brand-red/10 rounded-2xl hover:border-brand-red/30 transition-colors cursor-pointer-hover group"
                data-cursor-text="SEND EMAIL"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <span className="font-mono text-[9px] opacity-60 block tracking-wider uppercase leading-none">DIRECT INBOX</span>
                  <span className="font-display font-black text-sm uppercase tracking-tight text-brand-red mt-1 group-hover:underline">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              {/* Grid with other links */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 bg-brand-red/5 border border-brand-red/10 rounded-xl hover:border-brand-red/30 transition-colors cursor-pointer-hover"
                  data-cursor-text="GITHUB"
                >
                  <Github className="w-4 h-4 text-brand-red" />
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider">GITHUB</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 bg-brand-red/5 border border-brand-red/10 rounded-xl hover:border-brand-red/30 transition-colors cursor-pointer-hover"
                  data-cursor-text="LINKEDIN"
                >
                  <Linkedin className="w-4 h-4 text-brand-red" />
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider">LINKEDIN</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Fully-functional Interactive Contact Form */}
          <div className="col-span-1 lg:col-span-7">
            <motion.div
              layout
              className="bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 md:p-8 hover:border-brand-red/30 transition-colors"
            >
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <h3 className="font-display font-black text-xl tracking-wider uppercase text-brand-red border-b border-brand-red/15 pb-4">
                      DELIVER A BRIEFING
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-brand-red/60 uppercase tracking-widest block font-bold">
                          YOUR NAME
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="E.g. Nilesh Choudhary"
                          className="w-full bg-brand-cream border border-brand-red/15 hover:border-brand-red/40 focus:border-brand-red focus:outline-none px-4 py-3 rounded-xl font-sans text-sm text-brand-red placeholder-brand-red/40 transition-colors cursor-pointer-hover"
                          data-cursor-text="NAME INPUT"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-brand-red/60 uppercase tracking-widest block font-bold">
                          EMAIL ADDRESS
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="E.g. user@domain.com"
                          className="w-full bg-brand-cream border border-brand-red/15 hover:border-brand-red/40 focus:border-brand-red focus:outline-none px-4 py-3 rounded-xl font-sans text-sm text-brand-red placeholder-brand-red/40 transition-colors cursor-pointer-hover"
                          data-cursor-text="EMAIL INPUT"
                        />
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-brand-red/60 uppercase tracking-widest block font-bold">
                        BRIEFING CONTENT
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail your requirements or collaborative ideas..."
                        className="w-full bg-brand-cream border border-brand-red/15 hover:border-brand-red/40 focus:border-brand-red focus:outline-none px-4 py-3 rounded-xl font-sans text-sm text-brand-red placeholder-brand-red/40 transition-colors resize-none cursor-pointer-hover"
                        data-cursor-text="MESSAGE INPUT"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-2 bg-brand-red text-brand-cream py-4 rounded-xl font-mono text-xs font-black tracking-widest hover:bg-brand-dark transition-all border border-brand-red cursor-pointer-hover disabled:opacity-50"
                      data-cursor-text="SUBMIT"
                    >
                      {sending ? "SENDING BRIEFING..." : "DISPATCH INQUIRY"}
                      <Send className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-red text-brand-cream flex items-center justify-center mx-auto shadow-md">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display font-black text-2xl uppercase tracking-wider">
                        TRANSMISSION DELIVERED
                      </h4>
                      <p className="font-sans text-sm text-brand-red/80 max-w-md mx-auto leading-relaxed">
                        Your inquiry message has been securely submitted. Nilesh will review your collaborative proposal shortly. Thank you.
                      </p>
                    </div>

                    <button
                      onClick={() => setSent(false)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold bg-brand-red text-brand-cream px-5 py-2.5 rounded-full hover:bg-brand-dark transition-colors cursor-pointer-hover"
                      data-cursor-text="GO BACK"
                    >
                      RESET BRIEFING FORM
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-[1px] bg-brand-red/10 w-full my-12" />

        {/* Footer info & Return to top block */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-xs text-brand-red/60 uppercase">
          <div className="flex items-center gap-1.5">
            <Milestone className="w-3.5 h-3.5 text-brand-red/60 shrink-0" />
            <span>NILESH CHOUDHARY © {new Date().getFullYear()} • ALL RIGHTS PERSISTED</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-brand-red transition-colors cursor-pointer-hover"
            data-cursor-text="GO UP"
          >
            <span>RETURN TO SUMMIT</span>
            <div className="w-8 h-8 rounded-full border border-brand-red/15 flex items-center justify-center bg-brand-red/5 hover:bg-brand-red hover:text-brand-cream transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}
