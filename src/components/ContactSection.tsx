import { useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function ContactSection() {
  const { profile } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-pink-200/15 bg-[#130e17]/75 p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-pink-300">
                04 / Get In Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50">
                Let&apos;s connect.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Actively seeking Software Development Engineer (SDE) opportunities — internships
                and new-grad roles. Happy to chat about backend engineering, system design,
                cloud, or GenAI.
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-2xl border border-pink-200/10 bg-zinc-950/70 p-4">
                  <div className="text-xs text-zinc-500">Direct Email</div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 truncate font-mono text-xs sm:text-sm text-zinc-100 hover:text-pink-200"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-pink-300" />
                      <span className="truncate">{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:border-pink-300/30 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-pink-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-pink-200/10 bg-zinc-950/70 p-4">
                  <div className="text-xs text-zinc-500">Phone</div>
                  <a
                    href={`tel:${profile.phone}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-zinc-100 hover:text-pink-200"
                  >
                    <Phone className="h-4 w-4 text-pink-300" />
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-300 transition hover:border-pink-300/30 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                {profile.socials.github.label}
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-300 transition hover:border-pink-300/30 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                {profile.socials.linkedin.label}
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-300 transition hover:border-pink-300/30 hover:text-white"
              >
                <Code2 className="h-3.5 w-3.5" />
                {profile.socials.leetcode.label}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Recruiter / Engineer Name"
                  className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-pink-300/50 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-pink-300/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Tell me about the SDE opportunity, team, or project..."
                className="mt-1.5 w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-pink-300/50 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-zinc-500">
                Opens your default email client pre-filled with your message.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-pink-200 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-pink-300 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>
            </div>

            {submitted && (
              <div className="rounded-xl border border-pink-300/30 bg-pink-300/10 px-4 py-2.5 text-xs text-pink-200">
                Draft opened in your mail client. Or reach out directly at{' '}
                <span className="font-mono">{profile.email}</span>.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
