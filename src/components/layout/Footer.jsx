import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, CheckCircle2, Dumbbell } from 'lucide-react';
import GitHubIcon from '../ui/GitHubIcon';
import BrandLogo from '../ui/BrandLogo';
import { useApp } from '../../context/AppContext';
import { readStorage, writeStorage, STORAGE_KEYS } from '../../utils/storage';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(
    () => Boolean(readStorage(STORAGE_KEYS.NEWSLETTER, null))
  );
  const { showToast } = useApp();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    writeStorage(STORAGE_KEYS.NEWSLETTER, { email: cleaned, date: new Date().toISOString() });
    setSubscribed(true);
    setEmail('');
    showToast('Weekly training & nutrition tips enabled!');
  };

  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + Tip Signup */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Evidence-based strength training, realistic nutrition, and clean progress tracking
              built by Santhosh Kumar to help you build lasting strength and confidence.
            </p>

            <div className="mt-6 max-w-sm">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Save Your Weekly Fitness Briefing
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  <span>You&apos;re on the list! Stay consistent.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-field py-2.5"
                    aria-label="Email for weekly fitness tips"
                  />
                  <button
                    type="submit"
                    className="btn-primary flex-shrink-0 px-4 py-2.5"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
              <p className="mt-1.5 text-[11px] text-zinc-500">
                Stored locally in your browser — zero spam.
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-200">
                Training
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li><Link to="/fitness" className="transition hover:text-orange-400">4-Day Workout Plan</Link></li>
                <li><Link to="/tools" className="transition hover:text-orange-400">Fitness Calculators</Link></li>
                <li><Link to="/nutrition" className="transition hover:text-orange-400">Nutrition &amp; Macros</Link></li>
                <li><Link to="/transform" className="transition hover:text-orange-400">Progress Tracker</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-200">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li><Link to="/" className="transition hover:text-orange-400">Home</Link></li>
                <li><Link to="/about" className="transition hover:text-orange-400">About ShapeUP</Link></li>
                <li><Link to="/contact" className="transition hover:text-orange-400">Contact Coach</Link></li>
                <li><Link to="/login" className="transition hover:text-orange-400">Member Portal</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-200">
                Legal &amp; Info
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li><Link to="/privacy" className="transition hover:text-orange-400">Privacy Policy</Link></li>
                <li><Link to="/terms" className="transition hover:text-orange-400">Terms &amp; Disclaimer</Link></li>
                <li>
                  <a
                    href="https://github.com/Santhoshkg14/ShapeUP"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-orange-400"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Source on GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-2 text-xs text-zinc-500">
            <Dumbbell className="h-3.5 w-3.5 text-orange-500" />
            © {new Date().getFullYear()} ShapeUP by Santhosh Kumar. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Santhoshkg14/ShapeUP"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:border-orange-500/40 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              aria-label="Contact Santhosh"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:border-orange-500/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
