import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, User } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import { useApp } from '../../context/AppContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/fitness', label: 'Workouts' },
  { to: '/tools', label: 'Tools' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/transform', label: 'Transform' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, openBookingModal } = useApp();

  // Auto-close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-zinc-950/90 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-white/5 bg-zinc-950/70 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-400'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openBookingModal}
            className="hidden items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-100 transition hover:border-orange-500/40 hover:bg-white/10 sm:inline-flex"
          >
            <Calendar className="h-3.5 w-3.5 text-orange-400" />
            Book Free Session
          </button>

          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-3.5 py-2 text-xs font-semibold text-white shadow-glow-sm transition hover:from-orange-400 hover:to-orange-500 sm:px-4"
          >
            <User className="h-3.5 w-3.5" />
            {user ? user.name.split(' ')[0] : 'Sign In'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-zinc-950/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden animate-fade-up">
          <ul className="grid gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-orange-500/15 text-orange-400'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openBookingModal();
            }}
            className="btn-primary mt-4 w-full"
          >
            <Calendar className="h-4 w-4" />
            Book A Free Session
          </button>
        </div>
      )}
    </header>
  );
}
