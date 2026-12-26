import { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Clock,
  MapPin,
  Copy,
  MessageSquare,
} from 'lucide-react';
import GitHubIcon from '../components/ui/GitHubIcon';
import SectionHeader from '../components/ui/SectionHeader';
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage';
import { useApp } from '../context/AppContext';

const TOPICS = [
  'Personal Workout Guidance',
  'Fat Loss / Nutrition Plan',
  'Muscle Building Strategy',
  'Website Feedback',
  'General Question',
];

export default function Contact() {
  const { user, showToast } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null);
  const [history, setHistory] = useState(() => readStorage(STORAGE_KEYS.INQUIRIES, []));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share at least 10 characters in your message.');
      return;
    }

    const inquiry = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    };

    const next = [inquiry, ...history].slice(0, 8);
    setHistory(next);
    writeStorage(STORAGE_KEYS.INQUIRIES, next);
    setSent(inquiry);
    setMessage('');
    setError('');
    showToast('Inquiry saved! Copy it anytime to send directly.');
  };

  const copyInquiry = async (inq) => {
    const text = `ShapeUP Inquiry (${inq.id})\nName: ${inq.name}\nEmail: ${inq.email}\nTopic: ${inq.topic}\nMessage: ${inq.message}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Message copied to clipboard!');
    } catch {
      showToast('Unable to copy automatically — please select and copy.', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="Get In Touch"
        title="Contact"
        highlight="ShapeUP"
        subtitle="Have a question about the 4-day split, macros, or starting your fitness routine? Drop a message below."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="surface-card p-6 sm:p-8 lg:col-span-7">
          {sent ? (
            <div className="space-y-5 py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Message Saved • {sent.id}
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
                  Thanks for reaching out, {sent.name.split(' ')[0]}!
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Because ShapeUP is hosted as a static site, your note is saved privately in your
                  browser history. Use the copy button below to paste it into your email or chat app.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => copyInquiry(sent)} className="btn-secondary">
                  <Copy className="h-4 w-4 text-orange-400" />
                  Copy Formatted Message
                </button>
                <button type="button" onClick={() => setSent(null)} className="btn-primary">
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="input-field"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t} className="bg-zinc-900">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your fitness goals, experience level, or question..."
                  className="input-field resize-none"
                  required
                />
              </div>

              {error && (
                <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                Save &amp; Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info Sidebar */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="surface-card p-6 space-y-5">
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              Direct Channels
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">GitHub Profile &amp; Repo</p>
                  <a
                    href="https://github.com/Santhoshkg14/ShapeUP"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-orange-400 hover:underline"
                  >
                    github.com/Santhoshkg14/ShapeUP
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Typical Coaching Hours</p>
                  <p className="text-xs text-zinc-400">Mon – Sat • 6:00 AM – 9:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Mode</p>
                  <p className="text-xs text-zinc-400">Remote Guidance &amp; Self-Guided Web Tools</p>
                </div>
              </div>
            </div>
          </div>

          {history.length > 0 && (
            <div className="surface-card p-6">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                <MessageSquare className="h-4 w-4 text-orange-400" />
                Recent Saved Notes
              </h4>
              <ul className="space-y-2.5">
                {history.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-white/5 bg-zinc-950/75 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-orange-300">{item.topic}</span>
                      <button
                        type="button"
                        onClick={() => copyInquiry(item)}
                        className="text-zinc-400 hover:text-white"
                        aria-label="Copy inquiry"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 line-clamp-2 text-zinc-400">{item.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
