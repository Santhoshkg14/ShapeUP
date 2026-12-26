import { useState } from 'react';
import { CheckCircle2, Calendar, Clock, Target } from 'lucide-react';
import { readStorage, writeStorage, STORAGE_KEYS } from '../../utils/storage';
import { useApp } from '../../context/AppContext';

const TIME_SLOTS = [
  'Morning (6:00 – 9:00 AM)',
  'Midday (12:00 – 2:00 PM)',
  'Evening (5:30 – 8:30 PM)',
  'Flexible / Async Check-in',
];

const GOALS = ['Fat Loss', 'Muscle Gain', 'Strength & Fitness', 'Body Recomposition'];

export default function BookingModal({ onClose }) {
  const { user, showToast } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Fat Loss');
  const [slot, setSlot] = useState(TIME_SLOTS[2]);
  const [mode, setMode] = useState('Online');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const booking = {
      id: `SUP-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      goal,
      slot,
      mode,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = readStorage(STORAGE_KEYS.BOOKINGS, []);
    writeStorage(STORAGE_KEYS.BOOKINGS, [booking, ...existing].slice(0, 10));
    setError('');
    setConfirmed(booking);
    showToast('Free session request saved!');
  };

  if (confirmed) {
    return (
      <div className="space-y-5 py-2 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Request Confirmed
          </p>
          <h4 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
            You&apos;re Locked In, {confirmed.name.split(' ')[0]}!
          </h4>
          <p className="mt-2 text-sm text-zinc-400">
            Reference <span className="font-semibold text-orange-400">{confirmed.id}</span> has been
            saved locally in your browser. Use the Contact page anytime to share additional details.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950/80 p-4 text-left text-xs space-y-2">
          <div className="flex justify-between gap-4">
            <span className="text-zinc-400">Goal</span>
            <span className="font-semibold text-white">{confirmed.goal}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-zinc-400">Session Type</span>
            <span className="font-semibold text-white">{confirmed.mode}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-zinc-400">Preferred Slot</span>
            <span className="font-semibold text-white">{confirmed.slot}</span>
          </div>
        </div>

        <button type="button" onClick={onClose} className="btn-primary w-full">
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-xs leading-relaxed text-zinc-400">
        Kickstart your transformation with a complimentary 20-minute goal assessment and custom
        roadmap tailored around your schedule.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="book-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Full Name *
          </label>
          <input
            id="book-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input-field"
            required
          />
        </div>
        <div>
          <label htmlFor="book-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Email *
          </label>
          <input
            id="book-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-field"
            required
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="book-phone" className="mb-1.5 block text-xs font-medium text-zinc-300">
            Phone / WhatsApp (optional)
          </label>
          <input
            id="book-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="input-field"
          />
        </div>
        <div>
          <span className="mb-1.5 block text-xs font-medium text-zinc-300">Coaching Mode</span>
          <div className="grid grid-cols-2 gap-2">
            {['Online', 'In-Person'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                  mode === m
                    ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                    : 'border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-zinc-300">
          <Target className="h-3.5 w-3.5 text-orange-400" />
          Primary Goal
        </span>
        <div className="grid grid-cols-2 gap-2">
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                goal === g
                  ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                  : 'border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="book-slot"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-zinc-300"
        >
          <Clock className="h-3.5 w-3.5 text-orange-400" />
          Preferred Time Slot
        </label>
        <select
          id="book-slot"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
          className="input-field"
        >
          {TIME_SLOTS.map((s) => (
            <option key={s} value={s} className="bg-zinc-900">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="book-notes" className="mb-1.5 block text-xs font-medium text-zinc-300">
          Anything we should know? (optional)
        </label>
        <textarea
          id="book-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Current routine, injuries, equipment available..."
          className="input-field resize-none"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full">
        <Calendar className="h-4 w-4" />
        Confirm Free Session Request
      </button>
      <p className="text-center text-[11px] text-zinc-500">
        Demo booking saved locally inside your browser for instant offline tracking.
      </p>
    </form>
  );
}
