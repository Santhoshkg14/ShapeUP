import { useState, useMemo } from 'react';
import {
  TrendingUp,
  Plus,
  Trash2,
  Target,
  Flame,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { TRANSFORMATION_PHASES, HABIT_LIST } from '../data/fitnessData';
import { assetUrl } from '../utils/assets';
import {
  readStorage,
  writeStorage,
  STORAGE_KEYS,
  todayISO,
  getLastNDates,
  formatShortDate,
} from '../utils/storage';
import SectionHeader from '../components/ui/SectionHeader';
import { useApp } from '../context/AppContext';

function WeightChart({ entries, targetWeight }) {
  const sorted = useMemo(
    () => [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-14),
    [entries]
  );

  if (sorted.length < 2) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-white/10 bg-zinc-950/60 p-6 text-center text-xs text-zinc-500">
        Log at least 2 weigh-ins to unlock your live progress trend chart.
      </div>
    );
  }

  const values = sorted.map((e) => Number(e.weight));
  if (targetWeight) values.push(Number(targetWeight));
  const minVal = Math.min(...values) - 1;
  const maxVal = Math.max(...values) + 1;
  const range = Math.max(1, maxVal - minVal);

  const W = 560;
  const H = 200;
  const padX = 40;
  const padY = 22;

  const points = sorted.map((e, i) => {
    const x = padX + (i / (sorted.length - 1)) * (W - padX * 2);
    const y = padY + (1 - (Number(e.weight) - minVal) / range) * (H - padY * 2);
    return { ...e, x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${H - padY} L ${points[0].x} ${H - padY} Z`;
  const targetY = targetWeight
    ? padY + (1 - (Number(targetWeight) - minVal) / range) * (H - padY * 2)
    : null;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-52 w-full min-w-[360px]" role="img" aria-label="Weight trend chart">
        <defs>
          <linearGradient id="wt-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.5, 1].map((pct) => {
          const y = padY + pct * (H - padY * 2);
          const label = (maxVal - pct * range).toFixed(1);
          return (
            <g key={pct}>
              <line x1={padX} y1={y} x2={W - padX} y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
              <text x={padX - 8} y={y + 4} textAnchor="end" fill="#71717a" fontSize="10">
                {label}
              </text>
            </g>
          );
        })}

        {/* Target line */}
        {targetY !== null && targetY >= padY && targetY <= H - padY && (
          <g>
            <line
              x1={padX}
              y1={targetY}
              x2={W - padX}
              y2={targetY}
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x={W - padX} y={targetY - 6} textAnchor="end" fill="#34d399" fontSize="10" fontWeight="600">
              Goal {targetWeight} kg
            </text>
          </g>
        )}

        <path d={areaPath} fill="url(#wt-area)" />
        <path d={linePath} fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((p) => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r="4" fill="#09090b" stroke="#fb923c" strokeWidth="2" />
            <text x={p.x} y={H - 5} textAnchor="middle" fill="#71717a" fontSize="9">
              {formatShortDate(p.date)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Transform() {
  const { openBookingModal, showToast } = useApp();
  const [entries, setEntries] = useState(() => readStorage(STORAGE_KEYS.WEIGHT_HISTORY, []));
  const [goal, setGoal] = useState(() =>
    readStorage(STORAGE_KEYS.GOAL, { targetWeight: '70', title: 'Lean & Athletic' })
  );
  const [habits, setHabits] = useState(() => readStorage(STORAGE_KEYS.HABITS, {}));

  const [date, setDate] = useState(todayISO());
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');

  const last7 = useMemo(() => getLastNDates(7), []);

  const addEntry = (e) => {
    e.preventDefault();
    const w = Number(weight);
    if (!Number.isFinite(w) || w < 25 || w > 300) {
      showToast('Enter a valid weight between 25 and 300 kg.', 'error');
      return;
    }
    const next = [
      { id: Date.now(), date, weight: Number(w.toFixed(1)), note: note.trim() },
      ...entries,
    ].sort((a, b) => b.date.localeCompare(a.date));
    setEntries(next);
    writeStorage(STORAGE_KEYS.WEIGHT_HISTORY, next);
    setWeight('');
    setNote('');
    showToast(`Logged ${w.toFixed(1)} kg for ${formatShortDate(date)}!`);
  };

  const deleteEntry = (id) => {
    const next = entries.filter((e) => e.id !== id);
    setEntries(next);
    writeStorage(STORAGE_KEYS.WEIGHT_HISTORY, next);
  };

  const saveGoal = (partial) => {
    const next = { ...goal, ...partial };
    setGoal(next);
    writeStorage(STORAGE_KEYS.GOAL, next);
  };

  const toggleHabit = (iso, habitId) => {
    const dayMap = habits[iso] || {};
    const next = {
      ...habits,
      [iso]: { ...dayMap, [habitId]: !dayMap[habitId] },
    };
    setHabits(next);
    writeStorage(STORAGE_KEYS.HABITS, next);
  };

  const sortedAsc = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sortedAsc[sortedAsc.length - 1];
  const first = sortedAsc[0];
  const delta = latest && first ? Number((latest.weight - first.weight).toFixed(1)) : null;

  const habitChecksThisWeek = last7.reduce((sum, d) => {
    const dayMap = habits[d.iso] || {};
    return sum + HABIT_LIST.filter((h) => dayMap[h.id]).length;
  }, 0);
  const maxWeeklyHabits = last7.length * HABIT_LIST.length;
  const consistencyPct = Math.round((habitChecksThisWeek / maxWeeklyHabits) * 100);

  return (
    <div className="pb-20">
      {/* Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={assetUrl('images/fitness-transform.jpg')}
          alt="Athlete preparing to deadlift with chalk"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              as="h1"
              align="left"
              eyebrow="Transformation Dashboard"
              title="Measure Progress."
              highlight="Own The Process."
              subtitle="Log your weight trend, lock in daily habit streaks, and follow a structured 12-week roadmap. Everything stays saved privately in your browser."
            />
            <button type="button" onClick={openBookingModal} className="btn-primary self-start lg:self-auto">
              <Calendar className="h-4 w-4" />
              Book A Free Coaching Call
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* TOP KPI CARDS */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <p className="text-xs font-medium text-zinc-400">Latest Logged Weight</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums">
              {latest ? `${latest.weight} kg` : '—'}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {latest ? `Last updated ${formatShortDate(latest.date)}` : 'Add your first entry below'}
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="text-xs font-medium text-zinc-400">Total Logged Change</p>
            <p
              className={`mt-1 font-display text-4xl font-extrabold tabular-nums ${
                delta === null
                  ? 'text-white'
                  : delta < 0
                  ? 'text-emerald-400'
                  : delta > 0
                  ? 'text-sky-400'
                  : 'text-white'
              }`}
            >
              {delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta} kg`}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Goal: {goal.targetWeight || '—'} kg ({goal.title})
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="text-xs font-medium text-zinc-400">7-Day Habit Consistency</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-orange-400 tabular-nums">
              {consistencyPct}%
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${consistencyPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* WEIGHT TRACKER + CHART */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-card p-6 lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase text-white">
                  <TrendingUp className="h-5 w-5 text-orange-400" />
                  Weight Trend Chart
                </h2>
                <p className="text-xs text-zinc-400">Focus on weekly averages, not single-day fluctuations.</p>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-emerald-400" />
                <label htmlFor="goal-wt" className="text-xs text-zinc-400">
                  Target (kg):
                </label>
                <input
                  id="goal-wt"
                  type="number"
                  min="30"
                  max="250"
                  step="0.5"
                  value={goal.targetWeight}
                  onChange={(e) => saveGoal({ targetWeight: e.target.value })}
                  className="input-field w-20 py-1.5 px-2.5 text-center text-xs tabular-nums"
                />
              </div>
            </div>

            <WeightChart entries={entries} targetWeight={goal.targetWeight} />

            {/* Log Form */}
            <form onSubmit={addEntry} className="grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-3">
                <label htmlFor="log-date" className="mb-1 block text-xs font-medium text-zinc-300">
                  Date
                </label>
                <input
                  id="log-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="input-field py-2 text-xs"
                  required
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="log-weight" className="mb-1 block text-xs font-medium text-zinc-300">
                  Weight (kg)
                </label>
                <input
                  id="log-weight"
                  type="number"
                  min="25"
                  max="300"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="72.4"
                  className="input-field py-2 text-xs tabular-nums"
                  required
                />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="log-note" className="mb-1 block text-xs font-medium text-zinc-300">
                  Note (optional)
                </label>
                <input
                  id="log-note"
                  type="text"
                  maxLength={40}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Morning fasted check-in"
                  className="input-field py-2 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full py-2 text-xs">
                  <Plus className="h-4 w-4" />
                  Log
                </button>
              </div>
            </form>
          </div>

          {/* History List */}
          <div className="surface-card p-6 lg:col-span-4">
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              Recent Logs
            </h3>
            {entries.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center text-xs text-zinc-500">
                No weigh-ins logged yet. Start today to build your trend line!
              </p>
            ) : (
              <ul className="mt-4 max-h-[340px] space-y-2.5 overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-zinc-950/75 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-white tabular-nums">{entry.weight} kg</p>
                      <p className="text-[11px] text-zinc-400">
                        {formatShortDate(entry.date)}
                        {entry.note ? ` • ${entry.note}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      aria-label="Delete weigh-in"
                      className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* WEEKLY HABIT TRACKER */}
        <section className="surface-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase text-white">
                <Flame className="h-6 w-6 text-orange-400" />
                7-Day Discipline Tracker
              </h2>
              <p className="text-xs text-zinc-400">
                Check off your daily non-negotiables to build unstoppable momentum.
              </p>
            </div>
            <span className="rounded-full border border-orange-500/30 bg-orange-500/15 px-3.5 py-1 text-xs font-bold text-orange-300 tabular-nums">
              {habitChecksThisWeek} / {maxWeeklyHabits} completed
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[540px] border-separate border-spacing-y-2 text-left text-xs">
              <thead>
                <tr className="text-zinc-400">
                  <th className="px-3 py-1 font-semibold">Daily Habit</th>
                  {last7.map((d) => (
                    <th key={d.iso} className="px-2 py-1 text-center">
                      <div
                        className={`mx-auto inline-flex flex-col rounded-lg px-2 py-1 ${
                          d.isToday ? 'bg-orange-500/20 text-orange-300' : ''
                        }`}
                      >
                        <span className="text-[10px] uppercase">{d.dayShort}</span>
                        <span className="text-xs font-bold tabular-nums">{d.dayNum}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HABIT_LIST.map((h) => (
                  <tr key={h.id} className="bg-zinc-950/70">
                    <td className="rounded-l-xl border-y border-l border-white/5 px-4 py-3 font-semibold text-zinc-200">
                      {h.label}
                    </td>
                    {last7.map((d, i) => {
                      const done = Boolean(habits[d.iso]?.[h.id]);
                      const isLast = i === last7.length - 1;
                      return (
                        <td
                          key={d.iso}
                          className={`border-y border-white/5 px-2 py-2.5 text-center ${
                            isLast ? 'rounded-r-xl border-r' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleHabit(d.iso, h.id)}
                            aria-label={`${h.label} on ${d.iso}`}
                            className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                              done
                                ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-400'
                                : 'border-white/10 bg-zinc-900 text-zinc-600 hover:border-orange-500/40 hover:text-zinc-300'
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 12-WEEK ROADMAP */}
        <section>
          <SectionHeader
            align="left"
            eyebrow="Your Blueprint"
            title="12-Week Transformation"
            highlight="Roadmap"
            subtitle="Follow these three focused phases instead of rushing overnight changes."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {TRANSFORMATION_PHASES.map((p) => (
              <div key={p.phase} className="surface-card-hover p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                  {p.phase} • {p.weeks}
                </span>
                <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-200">
                  {p.goals.map((g) => (
                    <li key={g} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
