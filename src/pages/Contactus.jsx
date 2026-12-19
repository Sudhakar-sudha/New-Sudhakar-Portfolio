import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "../lib/motion";
import { Send, Phone } from "lucide-react";
import axios from "axios";

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const inputClass =
  "w-full rounded-xl border border-lightblue-100 bg-lightblue-50/60 px-4 py-3 text-darkblue-900 placeholder:text-darkblue-800/40 " +
  "transition focus:border-lightblue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lightblue-400/40";

const Contact = () => {
  const form = useRef(null);
  const reduce = useReducedMotion();

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");



  const sendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(form.current);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await axios.post(
        "https://localestartup-backend.onrender.com/api/sudhakar/contact",
        data
      );
      if (res.data.success) {
        setSent(true);
        form.current.reset();
        setTimeout(() => setSent(false), 3000);
      } else {
        setError("Could not send your message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-10 text-darkblue-900"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-darkblue-500"><span className="font-mono text-gold">07 — </span>Contact</p>
          <h2 className="text-3xl font-bold tracking-tight text-darkblue-900 sm:text-5xl">Get in touch</h2>
          <p className="mt-4 text-base leading-relaxed text-darkblue-800/70 sm:text-lg">
            Feel free to reach out for collaborations, college projects, or startup ideas. I’m always open to help
            and guide you.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative">
              <div className="absolute -inset-3 -z-10" />
              <img
                src="./Questions.png"
                alt="Ask Sudhakar"
                loading="lazy"
                className="h-60 w-60 rounded-2xl object-cover transition-transform duration-700 ease-premium hover:scale-[1.02] sm:h-72 sm:w-72"
              />
            </div>

            <p className="mt-8 text-base text-darkblue-800/80">Any queries or doubts? Ask me right away.</p>

            <a
              href="tel:+917092238804"
              className="mt-4 inline-flex items-center gap-3 rounded-full border border-lightblue-200 bg-white px-6 py-3 text-lg font-semibold text-darkblue-700
                         transition-colors duration-300 hover:border-royal"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lightblue-50 text-royal">
                <Phone className="h-4 w-4" />
              </span>
              70922&nbsp;38804
            </a>

            <p className="mt-4 text-sm text-darkblue-800/60">Always available for live or college projects.</p>
          </motion.div>

          {/* Right: form */}
          <motion.form
            ref={form}
            onSubmit={sendMessage}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="rounded-3xl border border-line bg-white p-6 sm:p-8"
          >
            <h3 className="mb-6 text-2xl font-semibold text-darkblue-900">Send a message</h3>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-darkblue-800/80">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-darkblue-800/80">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="youremail@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-darkblue-800/80">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your idea or project…"
                  required
                  className={`${inputClass} resize-none`}
                />
              </div>

              <motion.button
                whileTap={reduce ? undefined : { scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal py-3 font-semibold text-ivory
                           transition-colors duration-300 hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send className="h-5 w-5" />
                {loading ? "Sending…" : sent ? "Message sent" : "Send message"}
              </motion.button>

              <p
                role="status"
                aria-live="polite"
                className={`min-h-[1.25rem] text-center text-sm ${error ? "text-gray-900" : "text-darkblue-600"}`}
              >
                {error || (sent ? "Thanks! I’ll get back to you soon." : "")}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;