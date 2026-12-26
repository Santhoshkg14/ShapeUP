import { useState } from 'react';
import { Scale, Flame, Dumbbell, Droplets, Trash2, Plus, Minus } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import BMICalculator from '../components/features/BMICalculator';
import {
  ACTIVITY_LEVELS,
  FITNESS_GOALS,
  calculateTDEE,
  calculateOneRepMax,
  calculateWaterTarget,
} from '../utils/calculators';
import { readStorage, writeStorage, STORAGE_KEYS, todayISO, formatShortDate } from '../utils/storage';
import { useApp } from '../context/AppContext';

const TABS = [
  { id: 'bmi', label: 'BMI & Weight', icon: Scale },
  { id: 'tdee', label: 'Calories & Macros', icon: Flame },
  { id: '1rm', label: '1RM Strength', icon: Dumbbell },
  { id: 'water', label: 'Hydration Logger', icon: Droplets },
];

export default function Tools() {
  const [tab, setTab] = useState('bmi');
  const { showToast } = useApp();

  // BMI saved history
  const [bmiHistory, setBmiHistory] = useState(() => readStorage(STORAGE_KEYS.BMI_HISTORY, []));

  // TDEE state
  const [tdeeForm, setTdeeForm] = useState({
    gender: 'Male',
    age: '25',
    heightCm: '175',
    weightKg: '72',
    activityId: 'moderate',
    goalId: 'recomp',
  });
  const [tdeeResult, setTdeeResult] = useState(() =>
    calculateTDEE({
      gender: 'Male',
      age: 25,
      heightCm: 175,
      weightKg: 72,
      activityId: 'moderate',
      goalId: 'recomp',
    })
  );

  // 1RM state
  const [ormWeight, setOrmWeight] = useState('80');
  const [ormReps, setOrmReps] = useState('6');
  const [ormResult, setOrmResult] = useState(() => calculateOneRepMax(80, 6));

  // Water state
  const [waterWeight, setWaterWeight] = useState('72');
  const [waterMins, setWaterMins] = useState('60');
  const [hotClimate, setHotClimate] = useState(true);
  const [waterLog, setWaterLog] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.WATER, { date: todayISO(), glasses: 0 });
    return saved.date === todayISO() ? saved : { date: todayISO(), glasses: 0 };
  });
  const waterTarget = calculateWaterTarget(waterWeight, waterMins, hotClimate);

  const adjustGlasses = (delta) => {
    const nextCount = Math.max(0, Math.min(25, waterLog.glasses + delta));
    const next = { date: todayISO(), glasses: nextCount };
    setWaterLog(next);
    writeStorage(STORAGE_KEYS.WATER, next);
    if (waterTarget && !waterTarget.error && nextCount === waterTarget.glasses && delta > 0) {
      showToast('Daily hydration target reached!');
    }
  };

  const handleTdeeSubmit = (e) => {
    e.preventDefault();
    setTdeeResult(calculateTDEE(tdeeForm));
  };

  const handleOrmSubmit = (e) => {
    e.preventDefault();
    setOrmResult(calculateOneRepMax(ormWeight, ormReps));
  };

  const clearBmiHistory = () => {
    setBmiHistory([]);
    writeStorage(STORAGE_KEYS.BMI_HISTORY, []);
    showToast('BMI history cleared.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="Evidence-Based Calculators"
        title="ShapeUP"
        highlight="Performance Suite"
        subtitle="Dial in your healthy weight range, daily calorie & macro targets, estimated 1-rep max, and daily hydration—zero guesswork."
      />

      {/* Tab Selector */}
      <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                tab === t.id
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

      {/* Panels */}
      <div className="mx-auto mt-8 max-w-4xl">
        {/* BMI */}
        {tab === 'bmi' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="surface-card p-6 lg:col-span-7">
              <h3 className="mb-4 font-display text-2xl font-extrabold uppercase text-white">
                BMI &amp; Healthy Weight Range
              </h3>
              <BMICalculator onSaved={(next) => setBmiHistory(next)} />
            </div>

            <div className="surface-card p-6 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  Saved History
                </h3>
                {bmiHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBmiHistory}
                    className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
              </div>

              {bmiHistory.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center text-xs text-zinc-500">
                  Save a BMI calculation to track snapshots over time.
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {bmiHistory.slice(0, 8).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-zinc-950/70 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-white">{item.category}</p>
                        <p className="text-[11px] text-zinc-500">
                          {formatShortDate(item.date)} • {item.weightKg} kg / {item.heightCm} cm
                        </p>
                      </div>
                      <span className="font-display text-2xl font-extrabold text-orange-400 tabular-nums">
                        {item.bmi}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* TDEE & MACROS */}
        {tab === 'tdee' && (
          <div className="surface-card p-6 sm:p-8">
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              Daily Calories &amp; Macro Split
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Powered by the clinically validated Mifflin-St Jeor equation.
            </p>

            <form onSubmit={handleTdeeSubmit} className="mt-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-4">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-zinc-300">Gender</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Male', 'Female'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setTdeeForm((f) => ({ ...f, gender: g }))}
                        className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                          tdeeForm.gender === g
                            ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                            : 'border-white/10 bg-zinc-950 text-zinc-400'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="tdee-age" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Age
                  </label>
                  <input
                    id="tdee-age"
                    type="number"
                    min="13"
                    max="100"
                    value={tdeeForm.age}
                    onChange={(e) => setTdeeForm((f) => ({ ...f, age: e.target.value }))}
                    className="input-field tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="tdee-height" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Height (cm)
                  </label>
                  <input
                    id="tdee-height"
                    type="number"
                    min="100"
                    max="250"
                    value={tdeeForm.heightCm}
                    onChange={(e) => setTdeeForm((f) => ({ ...f, heightCm: e.target.value }))}
                    className="input-field tabular-nums"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="tdee-weight" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Weight (kg)
                  </label>
                  <input
                    id="tdee-weight"
                    type="number"
                    min="25"
                    max="300"
                    step="0.5"
                    value={tdeeForm.weightKg}
                    onChange={(e) => setTdeeForm((f) => ({ ...f, weightKg: e.target.value }))}
                    className="input-field tabular-nums"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tdee-activity" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Weekly Activity Level
                  </label>
                  <select
                    id="tdee-activity"
                    value={tdeeForm.activityId}
                    onChange={(e) => setTdeeForm((f) => ({ ...f, activityId: e.target.value }))}
                    className="input-field"
                  >
                    {ACTIVITY_LEVELS.map((a) => (
                      <option key={a.id} value={a.id} className="bg-zinc-900">
                        {a.label} — {a.desc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-zinc-300">Goal</span>
                  <div className="grid grid-cols-3 gap-2">
                    {FITNESS_GOALS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setTdeeForm((f) => ({ ...f, goalId: g.id }))}
                        className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                          tdeeForm.goalId === g.id
                            ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                            : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                Calculate My Macros
              </button>
            </form>

            {tdeeResult?.error ? (
              <p className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {tdeeResult.error}
              </p>
            ) : (
              tdeeResult && (
                <div className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-zinc-950/90 p-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                      <p className="text-xs text-zinc-400">Basal Metabolic Rate (BMR)</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                        {tdeeResult.bmr} <span className="text-base text-zinc-400">kcal</span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                      <p className="text-xs text-zinc-400">Maintenance (TDEE)</p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-zinc-200 tabular-nums">
                        {tdeeResult.tdee} <span className="text-base text-zinc-400">kcal</span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-orange-500/40 bg-orange-500/10 p-4">
                      <p className="text-xs font-medium text-orange-300">
                        Daily Target ({tdeeResult.goal.label})
                      </p>
                      <p className="mt-1 font-display text-3xl font-extrabold text-orange-400 tabular-nums">
                        {tdeeResult.targetCalories} <span className="text-base">kcal</span>
                      </p>
                    </div>
                  </div>

                  {/* Macro Bar */}
                  <div>
                    <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="bg-orange-500 transition-all duration-500"
                        style={{ width: `${tdeeResult.proteinPct}%` }}
                      />
                      <div
                        className="bg-sky-500 transition-all duration-500"
                        style={{ width: `${tdeeResult.carbsPct}%` }}
                      />
                      <div
                        className="bg-amber-400 transition-all duration-500"
                        style={{ width: `${tdeeResult.fatPct}%` }}
                      />
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                          Protein ({tdeeResult.proteinPct}%)
                        </p>
                        <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                          {tdeeResult.proteinG}g
                        </p>
                      </div>
                      <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                          Carbs ({tdeeResult.carbsPct}%)
                        </p>
                        <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                          {tdeeResult.carbsG}g
                        </p>
                      </div>
                      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                          Healthy Fats ({tdeeResult.fatPct}%)
                        </p>
                        <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                          {tdeeResult.fatG}g
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400">{tdeeResult.goal.desc}</p>
                </div>
              )
            )}
          </div>
        )}

        {/* 1RM ESTIMATOR */}
        {tab === '1rm' && (
          <div className="surface-card p-6 sm:p-8">
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              One-Rep Max (1RM) Estimator
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Estimate your max lift safely using the Epley formula and view training load zones.
            </p>

            <form onSubmit={handleOrmSubmit} className="mt-6 grid gap-4 sm:grid-cols-3 sm:items-end">
              <div>
                <label htmlFor="orm-weight" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Weight Lifted (kg)
                </label>
                <input
                  id="orm-weight"
                  type="number"
                  min="1"
                  max="500"
                  step="0.5"
                  value={ormWeight}
                  onChange={(e) => setOrmWeight(e.target.value)}
                  className="input-field tabular-nums"
                  required
                />
              </div>
              <div>
                <label htmlFor="orm-reps" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Reps Completed (1–20)
                </label>
                <input
                  id="orm-reps"
                  type="number"
                  min="1"
                  max="20"
                  value={ormReps}
                  onChange={(e) => setOrmReps(e.target.value)}
                  className="input-field tabular-nums"
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Estimate 1RM
              </button>
            </form>

            {ormResult?.error ? (
              <p className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {ormResult.error}
              </p>
            ) : (
              ormResult && (
                <div className="mt-7 space-y-5">
                  <div className="rounded-2xl border border-orange-500/35 bg-orange-500/10 p-5 text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-orange-300">
                      Estimated 1-Rep Max
                    </p>
                    <p className="mt-1 font-display text-6xl font-extrabold text-white tabular-nums">
                      {ormResult.oneRM} <span className="text-2xl text-orange-400">kg</span>
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-zinc-950 text-xs uppercase tracking-wider text-zinc-400">
                        <tr>
                          <th className="px-4 py-3">% of 1RM</th>
                          <th className="px-4 py-3">Load</th>
                          <th className="px-4 py-3">Typical Reps</th>
                          <th className="px-4 py-3">Training Focus</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 bg-zinc-950/60 text-xs sm:text-sm">
                        {ormResult.zones.map((z) => (
                          <tr key={z.pct} className="hover:bg-white/[0.03]">
                            <td className="px-4 py-3 font-bold text-orange-400 tabular-nums">
                              {z.pct}%
                            </td>
                            <td className="px-4 py-3 font-semibold text-white tabular-nums">
                              {z.load} kg
                            </td>
                            <td className="px-4 py-3 text-zinc-300 tabular-nums">{z.reps}</td>
                            <td className="px-4 py-3 text-zinc-400">{z.purpose}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* HYDRATION */}
        {tab === 'water' && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="surface-card p-6 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  Daily Water Target
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Personalized by body weight, workout duration, and climate.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="water-wt" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Body Weight (kg)
                  </label>
                  <input
                    id="water-wt"
                    type="number"
                    min="20"
                    max="300"
                    value={waterWeight}
                    onChange={(e) => setWaterWeight(e.target.value)}
                    className="input-field tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="water-mins" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Daily Training Minutes
                  </label>
                  <input
                    id="water-mins"
                    type="number"
                    min="0"
                    max="240"
                    value={waterMins}
                    onChange={(e) => setWaterMins(e.target.value)}
                    className="input-field tabular-nums"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-zinc-950/70 p-3.5 text-sm text-zinc-200">
                  <input
                    type="checkbox"
                    checked={hotClimate}
                    onChange={(e) => setHotClimate(e.target.checked)}
                    className="h-4 w-4 accent-orange-500"
                  />
                  Warm / humid climate (+0.5 L bonus)
                </label>
              </div>

              {waterTarget && !waterTarget.error && (
                <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
                  <p className="text-xs font-medium text-sky-300">Recommended Daily Intake</p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums">
                    {waterTarget.totalLiters} L{' '}
                    <span className="text-lg font-semibold text-sky-300">
                      ({waterTarget.glasses} glasses × 250 ml)
                    </span>
                  </p>
                </div>
              )}
            </div>

            <div className="surface-card flex flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  Today&apos;s Glass Logger
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Saved automatically for today ({formatShortDate(waterLog.date)}).
                </p>

                <div className="mt-6 text-center">
                  <p className="font-display text-6xl font-extrabold text-sky-400 tabular-nums">
                    {waterLog.glasses}
                    <span className="text-2xl text-zinc-500">
                      {' '}
                      / {waterTarget?.glasses || 12}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-zinc-400 tabular-nums">
                    {((waterLog.glasses * 250) / 1000).toFixed(2)} L logged today
                  </p>
                  <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (waterLog.glasses / (waterTarget?.glasses || 12)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => adjustGlasses(-1)}
                  className="btn-secondary flex-1"
                  aria-label="Remove one glass"
                >
                  <Minus className="h-4 w-4" />
                  1 Glass
                </button>
                <button
                  type="button"
                  onClick={() => adjustGlasses(1)}
                  className="btn-primary flex-1"
                >
                  <Plus className="h-4 w-4" />
                  Add 250 ml
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
