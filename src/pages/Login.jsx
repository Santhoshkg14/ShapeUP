import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  LogOut,
  CheckCircle2,
  Dumbbell,
  Droplets,
  Scale,
  TrendingUp,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { readStorage, writeStorage, STORAGE_KEYS, todayISO } from '../utils/storage';
import { WORKOUT_DAYS } from '../data/fitnessData';

export default function Login() {
  const { user, loginUser, updateUser, logoutUser, showToast } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState('Fat Loss');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const db = readStorage(STORAGE_KEYS.USERS_DB, {});

    if (mode === 'forgot') {
      if (!db[cleanEmail]) {
        setError('No local profile found with that email on this browser.');
        return;
      }
      setError('');
      setResetSent(true);
      showToast('Demo password reset acknowledged.');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    if (mode === 'signup') {
      if (name.trim().length < 2) {
        setError('Please enter your name.');
        return;
      }
      const profile = {
        name: name.trim(),
        email: cleanEmail,
        goal,
        joinedAt: new Date().toISOString(),
      };
      db[cleanEmail] = profile;
      writeStorage(STORAGE_KEYS.USERS_DB, db);
      setError('');
      loginUser(profile);
      return;
    }

    // Login mode (creates instant local profile if none exists yet for smooth demo experience)
    const existing = db[cleanEmail] || {
      name: cleanEmail.split('@')[0].replace(/[._-]+/g, ' '),
      email: cleanEmail,
      goal: 'Strength & Fitness',
      joinedAt: new Date().toISOString(),
    };
    db[cleanEmail] = existing;
    writeStorage(STORAGE_KEYS.USERS_DB, db);
    setError('');
    loginUser(existing);
  };

  if (user) {
    const workoutLog = readStorage(STORAGE_KEYS.WORKOUT_LOG, { completed: {} });
    const totalEx = WORKOUT_DAYS.reduce((s, d) => s + d.exercises.length, 0);
    const doneEx = Object.values(workoutLog.completed || {}).filter(Boolean).length;
    const bmiHistory = readStorage(STORAGE_KEYS.BMI_HISTORY, []);
    const weightHistory = readStorage(STORAGE_KEYS.WEIGHT_HISTORY, []);
    const waterData = readStorage(STORAGE_KEYS.WATER, { date: todayISO(), glasses: 0 });
    const todayGlasses = waterData.date === todayISO() ? waterData.glasses : 0;

    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="surface-card p-6 sm:p-8">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/40 bg-orange-500/15 font-display text-3xl font-extrabold uppercase text-orange-400">
                {user.name.slice(0, 1)}
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Active Member Profile
                </span>
                <h1 className="font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                  {user.name}
                </h1>
                <p className="text-xs text-zinc-400">{user.email}</p>
              </div>
            </div>

            <button type="button" onClick={logoutUser} className="btn-secondary self-start sm:self-auto">
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>

          {/* Goal Switcher */}
          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Current Fitness Focus
            </p>
            <div className="flex flex-wrap gap-2">
              {['Fat Loss', 'Muscle Gain', 'Body Recomposition', 'Strength & Fitness'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    updateUser({ goal: g });
                    showToast(`Goal updated to ${g}`);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    user.goal === g
                      ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                      : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Snapshot Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/fitness" className="surface-card-hover p-4">
              <Dumbbell className="h-5 w-5 text-orange-400" />
              <p className="mt-3 text-xs text-zinc-400">Workouts Checked</p>
              <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                {doneEx}/{totalEx}
              </p>
            </Link>
            <Link to="/tools" className="surface-card-hover p-4">
              <Scale className="h-5 w-5 text-emerald-400" />
              <p className="mt-3 text-xs text-zinc-400">Latest BMI</p>
              <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                {bmiHistory[0]?.bmi ?? '—'}
              </p>
            </Link>
            <Link to="/transform" className="surface-card-hover p-4">
              <TrendingUp className="h-5 w-5 text-amber-400" />
              <p className="mt-3 text-xs text-zinc-400">Weight Entries</p>
              <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                {weightHistory.length}
              </p>
            </Link>
            <Link to="/tools" className="surface-card-hover p-4">
              <Droplets className="h-5 w-5 text-sky-400" />
              <p className="mt-3 text-xs text-zinc-400">Water Today</p>
              <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                {todayGlasses} glasses
              </p>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/fitness" className="btn-primary">
              Continue Workout Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/transform" className="btn-secondary">
              Open Progress Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="surface-card p-7 sm:p-8">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/40 bg-orange-500/15 text-orange-400">
            <User className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold uppercase text-white">
            {mode === 'login'
              ? 'Member Sign In'
              : mode === 'signup'
              ? 'Create Profile'
              : 'Reset Password'}
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Track your workouts, BMI snapshots, and daily streaks privately.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/10 bg-zinc-950 p-1">
          {[
            { id: 'login', label: 'Sign In' },
            { id: 'signup', label: 'Sign Up' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setMode(t.id);
                setError('');
                setResetSent(false);
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                mode === t.id ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {resetSent ? (
          <div className="mt-6 space-y-4 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <p className="text-sm text-zinc-300">
              Because profiles are stored locally in this browser without a password server, you can
              sign right back in with your email and any new password.
            </p>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setResetSent(false);
              }}
              className="btn-primary w-full"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="input-field"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
                required
              />
            </div>

            {mode !== 'forgot' && (
              <div>
                <label htmlFor="auth-password" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 4 characters"
                  className="input-field"
                  required
                />
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-goal" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Primary Goal
                </label>
                <select
                  id="auth-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="input-field"
                >
                  {['Fat Loss', 'Muscle Gain', 'Body Recomposition', 'Strength & Fitness'].map((g) => (
                    <option key={g} value={g} className="bg-zinc-900">
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full">
              {mode === 'login'
                ? 'Sign In'
                : mode === 'signup'
                ? 'Create Local Profile'
                : 'Reset Local Access'}
            </button>

            <div className="flex items-center justify-between text-xs text-zinc-400">
              {mode === 'login' ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot');
                    setError('');
                  }}
                  className="text-orange-400 hover:underline"
                >
                  Forgot password?
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className="text-orange-400 hover:underline"
                >
                  Back to Sign In
                </button>
              )}
            </div>
          </form>
        )}

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-white/10 bg-zinc-950/75 p-3 text-[11px] leading-relaxed text-zinc-400">
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
          <span>
            Local demo portal: profiles and fitness logs are saved only in this browser&apos;s{' '}
            <code className="text-zinc-200">localStorage</code>—never uploaded to any server.
          </span>
        </div>
      </div>
    </div>
  );
}
