import { useState, useMemo } from 'react';
import {
  ChevronDown,
  CheckCircle2,
  Circle,
  Search,
  RotateCcw,
  Clock,
  Dumbbell,
  CalendarDays,
  Sparkles,
  Flame,
  Info,
  Timer,
} from 'lucide-react';
import {
  WORKOUT_DAYS,
  WEEKLY_SCHEDULE,
  WARMUP_ROUTINE,
  COOLDOWN_ROUTINE,
} from '../data/fitnessData';
import { assetUrl } from '../utils/assets';
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage';
import SectionHeader from '../components/ui/SectionHeader';
import RestTimer from '../components/features/RestTimer';
import { useApp } from '../context/AppContext';

const ALL_EXERCISES = WORKOUT_DAYS.flatMap((day) =>
  day.exercises.map((ex) => ({ ...ex, dayId: day.id, dayTitle: day.title }))
);

const MUSCLES = ['All', 'Chest', 'Triceps', 'Back / Lats', 'Biceps', 'Legs', 'Abs', 'Shoulders', 'Forearms'];

export default function Fitness() {
  const [activeTab, setActiveTab] = useState('split');
  const [expanded, setExpanded] = useState({
    day1: true,
    day2: false,
    day3: false,
    day4: false,
  });
  const [log, setLog] = useState(() =>
    readStorage(STORAGE_KEYS.WORKOUT_LOG, { completed: {}, weights: {} })
  );
  const [timerTrigger, setTimerTrigger] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [muscleFilter, setMuscleFilter] = useState('All');
  const { showToast } = useApp();

  const saveLog = (next) => {
    setLog(next);
    writeStorage(STORAGE_KEYS.WORKOUT_LOG, next);
  };

  const toggleExercise = (id) => {
    const completed = { ...log.completed, [id]: !log.completed[id] };
    saveLog({ ...log, completed });
  };

  const updateWeight = (id, value) => {
    const weights = { ...log.weights, [id]: value };
    saveLog({ ...log, weights });
  };

  const resetAllProgress = () => {
    saveLog({ completed: {}, weights: log.weights || {} });
    showToast('Checklist cleared — ready for your next week!', 'info');
  };

  const triggerRest = (seconds) => {
    setTimerTrigger({ seconds, key: Date.now() });
    showToast(`Rest timer started: ${seconds}s`, 'info');
  };

  const totalExercises = ALL_EXERCISES.length;
  const completedCount = ALL_EXERCISES.filter((ex) => log.completed[ex.id]).length;
  const overallPct = Math.round((completedCount / totalExercises) * 100);

  const filteredLibrary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_EXERCISES.filter((ex) => {
      const matchesMuscle = muscleFilter === 'All' || ex.muscle === muscleFilter;
      const matchesQuery =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q) ||
        ex.muscle.toLowerCase().includes(q) ||
        ex.cue.toLowerCase().includes(q);
      return matchesMuscle && matchesQuery;
    });
  }, [searchQuery, muscleFilter]);

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={assetUrl('images/fitness-workout.jpg')}
          alt="Modern gym squat rack and kettlebells"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              as="h1"
              align="left"
              eyebrow="ShapeUP Training Hub"
              title="The 4-Day"
              highlight="Workout Split"
              subtitle="Every classic ShapeUP exercise organized with sets, reps, rest intervals, coaching cues, working weight logs, and a live rest timer."
            />

            {/* Weekly Completion Badge */}
            <div className="surface-card w-full max-w-xs p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-300">Weekly Completion</span>
                <span className="font-bold text-orange-400 tabular-nums">
                  {completedCount} / {totalExercises} ({overallPct}%)
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <button
                type="button"
                onClick={resetAllProgress}
                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 transition hover:text-orange-400"
              >
                <RotateCcw className="h-3 w-3" />
                Reset week checkmarks
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              { id: 'split', label: '4-Day Workout Log', icon: Dumbbell },
              { id: 'schedule', label: 'Weekly Schedule & Mobility', icon: CalendarDays },
              { id: 'library', label: 'Exercise Library', icon: Search },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    activeTab === t.id
                      ? 'border-orange-500/60 bg-orange-500 text-white shadow-glow-sm'
                      : 'border-white/10 bg-zinc-900/70 text-zinc-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* TAB 1: WORKOUT SPLIT */}
        {activeTab === 'split' && (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Days Accordion */}
            <div className="space-y-4 lg:col-span-8">
              {WORKOUT_DAYS.map((day) => {
                const isOpen = expanded[day.id];
                const doneInDay = day.exercises.filter((e) => log.completed[e.id]).length;
                const dayPct = Math.round((doneInDay / day.exercises.length) * 100);

                return (
                  <div
                    key={day.id}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-orange-500/40 bg-zinc-900/80'
                        : 'border-white/10 bg-zinc-900/55 hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((prev) => ({ ...prev, [day.id]: !prev[day.id] }))
                      }
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 bg-gradient-to-r ${day.accent} p-5 text-left sm:p-6`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-zinc-950/70 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-400">
                            {day.dayLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-zinc-300">
                            <Clock className="h-3.5 w-3.5 text-zinc-400" />
                            {day.duration}
                          </span>
                          <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                            {doneInDay}/{day.exercises.length} done
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-white">
                          {day.title}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-300 sm:text-sm">{day.subtitle}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden text-xs font-bold text-white tabular-nums sm:inline">
                          {dayPct}%
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-zinc-300 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-orange-400' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-white/10 border-t border-white/10">
                        {day.exercises.map((ex) => {
                          const checked = Boolean(log.completed[ex.id]);
                          return (
                            <div
                              key={ex.id}
                              className={`flex flex-col gap-3 p-4 transition sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
                                checked ? 'bg-emerald-500/[0.04]' : 'hover:bg-white/[0.02]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button
                                  type="button"
                                  onClick={() => toggleExercise(ex.id)}
                                  aria-label={`Mark ${ex.name} ${checked ? 'incomplete' : 'complete'}`}
                                  className="mt-0.5 flex-shrink-0 transition"
                                >
                                  {checked ? (
                                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                                  ) : (
                                    <Circle className="h-5 w-5 text-zinc-500 hover:text-orange-400" />
                                  )}
                                </button>
                                <div>
                                  <p
                                    className={`text-sm font-semibold sm:text-base ${
                                      checked ? 'text-zinc-400 line-through' : 'text-white'
                                    }`}
                                  >
                                    {ex.name}
                                  </p>
                                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                                    <span className="rounded bg-white/10 px-2 py-0.5 font-medium text-zinc-200">
                                      {ex.muscle}
                                    </span>
                                    <span className="rounded bg-zinc-950 px-2 py-0.5 text-zinc-400">
                                      {ex.equipment}
                                    </span>
                                    <span className="font-semibold text-orange-300 tabular-nums">
                                      {ex.sets} sets × {ex.reps}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-zinc-400">
                                    <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-zinc-500" />
                                    {ex.cue}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pl-8 sm:pl-0">
                                <div className="w-24">
                                  <label htmlFor={`wt-${ex.id}`} className="sr-only">
                                    Working weight for {ex.name}
                                  </label>
                                  <input
                                    id={`wt-${ex.id}`}
                                    type="text"
                                    inputMode="decimal"
                                    value={log.weights[ex.id] || ''}
                                    onChange={(e) => updateWeight(ex.id, e.target.value)}
                                    placeholder="kg log"
                                    className="input-field py-1.5 px-2.5 text-center text-xs tabular-nums"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => triggerRest(ex.rest)}
                                  title={`Start ${ex.rest}s rest timer`}
                                  className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 tabular-nums transition hover:border-orange-500/50 hover:text-orange-300"
                                >
                                  <Timer className="h-3.5 w-3.5 text-orange-400" />
                                  {ex.rest}s
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sidebar: Rest Timer + Overload Tips */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-5">
                <RestTimer externalTrigger={timerTrigger} />

                <div className="surface-card p-5 space-y-3">
                  <div className="flex items-center gap-2 text-orange-400">
                    <Flame className="h-4 w-4" />
                    <h3 className="text-sm font-bold text-white">Progressive Overload Rule</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Log your working weight in the <span className="text-zinc-200">kg log</span> box
                    beside each lift. When you hit the top of the rep range cleanly across every
                    set, add <span className="font-semibold text-white">1.25–2.5 kg</span> next week.
                  </p>
                  <div className="rounded-xl border border-white/5 bg-zinc-950/70 p-3 text-xs text-zinc-300 space-y-1">
                    <p>• Leave 1–2 good reps in reserve on compounds</p>
                    <p>• Control the lowering phase (2 seconds)</p>
                    <p>• Hydrate between every 2–3 sets</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: WEEKLY SCHEDULE & WARM-UP */}
        {activeTab === 'schedule' && (
          <div className="space-y-8">
            <div className="surface-card p-6 sm:p-8">
              <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                Suggested 7-Day <span className="text-orange-400">Training Split</span>
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Built for maximum muscle recovery while staying active all week.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
                {WEEKLY_SCHEDULE.map((item) => {
                  const badgeStyle =
                    item.type === 'Strength'
                      ? 'border-orange-500/40 bg-orange-500/15 text-orange-300'
                      : item.type === 'Cardio'
                      ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
                      : item.type === 'Recovery'
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-white/5 text-zinc-400';

                  return (
                    <div
                      key={item.day}
                      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/80 p-4"
                    >
                      <div>
                        <span className="font-display text-2xl font-extrabold text-white">
                          {item.day}
                        </span>
                        <p className="mt-2 text-xs font-semibold leading-snug text-zinc-200">
                          {item.title}
                        </p>
                      </div>
                      <div className="mt-4">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${badgeStyle}`}>
                          {item.type}
                        </span>
                        {item.link && (
                          <button
                            type="button"
                            onClick={() => {
                              setExpanded((prev) => ({ ...prev, [item.link]: true }));
                              setActiveTab('split');
                            }}
                            className="mt-2 block text-[11px] font-medium text-orange-400 hover:underline"
                          >
                            Open day →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="surface-card p-6">
                <span className="eyebrow">
                  <Sparkles className="h-3.5 w-3.5" />
                  Before Every Session
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold uppercase text-white">
                  5-Minute Dynamic Warm-Up
                </h3>
                <ul className="mt-4 space-y-3">
                  {WARMUP_ROUTINE.map((step) => (
                    <li
                      key={step.name}
                      className="rounded-xl border border-white/5 bg-zinc-950/70 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">{step.name}</p>
                        <span className="text-xs font-bold text-orange-400 tabular-nums">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{step.note}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card p-6">
                <span className="eyebrow">After Lifting</span>
                <h3 className="mt-3 font-display text-2xl font-extrabold uppercase text-white">
                  Cool-Down &amp; Recovery Flow
                </h3>
                <ul className="mt-4 space-y-3">
                  {COOLDOWN_ROUTINE.map((step) => (
                    <li
                      key={step.name}
                      className="rounded-xl border border-white/5 bg-zinc-950/70 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">{step.name}</p>
                        <span className="text-xs font-bold text-emerald-400 tabular-nums">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{step.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EXERCISE LIBRARY */}
        {activeTab === 'library' && (
          <div className="space-y-6">
            <div className="surface-card p-5 space-y-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exercise, muscle group, or equipment (e.g. dumbbell, cable, curl)..."
                  className="input-field pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {MUSCLES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMuscleFilter(m)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      muscleFilter === m
                        ? 'border-orange-500/60 bg-orange-500/20 text-orange-300'
                        : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {filteredLibrary.length === 0 ? (
              <div className="surface-card p-10 text-center text-sm text-zinc-400">
                No exercises match that search. Try clearing the filter.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredLibrary.map((ex) => (
                  <div key={ex.id} className="surface-card-hover flex flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded bg-orange-500/15 px-2 py-0.5 font-semibold text-orange-300">
                        {ex.muscle}
                      </span>
                      <span className="text-zinc-400">{ex.equipment}</span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-white">{ex.name}</h4>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">{ex.cue}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <span className="font-semibold text-emerald-400 tabular-nums">
                        {ex.sets} × {ex.reps}
                      </span>
                      <span className="text-zinc-500">{ex.dayTitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
