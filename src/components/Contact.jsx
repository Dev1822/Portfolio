import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/Dev1822" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-daxin-patel/" },
  { label: "LeetCode", href: "https://leetcode.com/Dev_D_Patel" },
  { label: "YouTube", href: "https://www.youtube.com/@DevDaxinPatel" },
  { label: "X / Twitter", href: "https://x.com/DevPatel1822" },
];

export default function Contact({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const emailAddress = "devpatel2007jan@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link is always right beside it
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError("EmailJS configuration is missing. Please email me directly.");
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        publicKey
      );

      if (result.status === 200) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError(err.text || "Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Contact (Email First, Socials Second) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
                09 / Contact
              </span>
              <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary mb-3">
                Get in Touch
              </TitleTag>
              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                For internships, full-stack or data roles, or project
                collaborations, email is the fastest way to reach me.
              </p>
            </div>

            <div className="border-t border-theme-border divide-y divide-theme-border-light">
              {/* Email */}
              <div className="py-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                  Email (Preferred)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="text-base font-medium text-primary hover:text-accent transition-colors editorial-link"
                  >
                    {emailAddress}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2 py-1 border border-theme-border text-[11px] font-mono text-secondary hover:text-primary rounded-sm transition-colors"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="py-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                  Phone
                </span>
                <a
                  href="tel:+917990267752"
                  className="text-sm font-mono text-primary hover:text-accent transition-colors"
                >
                  +91 7990267752
                </a>
              </div>

              {/* Location */}
              <div className="py-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                  Location
                </span>
                <a
                  href="https://maps.google.com/?q=Kalol,Gujarat,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary hover:text-accent transition-colors editorial-link"
                >
                  <span>Kalol, Gujarat, India</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              {/* Socials */}
              <div className="py-4">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                  Elsewhere
                </span>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight size={12} className="opacity-60" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-theme-border bg-surface p-6 sm:p-8 rounded-sm space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-background border border-theme-border rounded-sm px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-background border border-theme-border rounded-sm px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-background border border-theme-border rounded-sm px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none transition-colors resize-y"
                  placeholder="Tell me what you're working on..."
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 border border-accent/50 bg-accent/10 text-sm text-primary rounded-sm"
                >
                  {error}
                </div>
              )}

              {isSubmitted && (
                <div
                  role="status"
                  className="p-3 border border-theme-border bg-background text-sm text-primary rounded-sm"
                >
                  Message sent. I&apos;ll reply soon.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-primary text-background text-sm font-medium rounded-sm hover:bg-accent hover:text-accent-fg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
