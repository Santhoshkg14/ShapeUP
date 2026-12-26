import { useState } from 'react';
import { Scale, Save, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  calculateBMI,
  feetInchesToCm,
  lbsToKg,
  kgToLbs,
} from '../../utils/calculators';
import { readStorage, writeStorage, STORAGE_KEYS, todayISO } from '../../utils/storage';
import { useApp } from '../../context/AppContext';

const COLOR_MAP = {
  sky: { text: 'text-sky-400', badge: 'bg-sky-500/15 border-sky-500/30 text-sky-300' },
  emerald: { text: 'text-emerald-400', badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' },
  amber: { text: 'text-amber-400', badge: 'bg-amber-500/15 border-amber-500/30 text-amber-300' },
  rose: { text: 'text-rose-400', badge: 'bg-rose-500/15 border-rose-500/30 text-rose-300' },
};

export default function BMICalculator({ compact = false, onSaved }) {
  const [unit, setUnit] = useState('metric');
  const [gender, setGender] = useState('Male');
  const [heightCm, setHeightCm] = useState('175');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weight, setWeight] = useState('72');
  const [result, setResult] = useState(() => calculateBMI(72, 175));
  const [error, setError] = useState('');
  const { showToast, closeBMIModal } = useApp();

  const handleCalculate = (e) => {
    e.preventDefault();
    const hCm = unit === 'metric' ? Number(heightCm) : feetInchesToCm(heightFt, heightIn);
    const wKg = unit === 'metric' ? Number(weight) : lbsToKg(Number(weight));
    const res = calculateBMI(wKg, hCm);
    if (!res) {
      setError('Please enter valid height and weight numbers.');
      setResult(null);
      return;
    }
    if (res.error) {
      setError(res.error);
      setResult(null);
      return;
    }
    setError('');
    setResult({ ...res, weightKg: Number(wKg.toFixed(1)), heightCm: Number(hCm.toFixed(1)) });
  };

  const handleSave = () => {
    if (!result || result.error) return;
    const history = readStorage(STORAGE_KEYS.BMI_HISTORY, []);
    const entry = {
      id: Date.now(),
      date: todayISO(),
      bmi: result.value,
      category: result.category,
      weightKg: result.weightKg ?? Number(unit === 'metric' ? weight : lbsToKg(Number(weight)).toFixed(1)),
      heightCm: result.heightCm ?? Number(unit === 'metric' ? heightCm : feetInchesToCm(heightFt, heightIn).toFixed(1)),
    };
    const next = [entry, ...history].slice(0, 20);
    writeStorage(STORAGE_KEYS.BMI_HISTORY, next);
    showToast(`BMI ${entry.bmi} saved to your local history.`);
    if (onSaved) onSaved(next);
  };

  const theme = result && !result.error ? COLOR_MAP[result.color] || COLOR_MAP.emerald : null;

  return (
    <div className="space-y-5">
      {/* Unit Switch */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-white/10 bg-zinc-950 p-1">
          {['metric', 'imperial'].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => {
                if (u === unit) return;
                if (u === 'imperial') {
                  setWeight(String(Math.round(kgToLbs(Number(weight) || 70))));
                } else {
                  setWeight(String(Math.round(lbsToKg(Number(weight) || 154))));
                }
                setUnit(u);
                setError('');
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                unit === u ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {u === 'metric' ? 'Metric (cm / kg)' : 'Imperial (ft / lbs)'}
            </button>
          ))}
        </div>
        <span className="hidden items-center gap-1.5 text-xs text-zinc-400 sm:inline-flex">
          <Scale className="h-3.5 w-3.5 text-orange-400" />
          Instant calculation
        </span>
      </div>

      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {['Male', 'Female'].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`rounded-xl border py-2.5 text-sm font-medium transition ${
                gender === g
                  ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                  : 'border-white/10 bg-zinc-950/60 text-zinc-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {unit === 'metric' ? (
            <div>
              <label htmlFor="bmi-height-cm" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Height (cm)
              </label>
              <input
                id="bmi-height-cm"
                type="number"
                min="100"
                max="250"
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="input-field tabular-nums"
                placeholder="175"
                required
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="bmi-height-ft" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Feet
                </label>
                <input
                  id="bmi-height-ft"
                  type="number"
                  min="3"
                  max="8"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  className="input-field tabular-nums"
                  required
                />
              </div>
              <div>
                <label htmlFor="bmi-height-in" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Inches
                </label>
                <input
                  id="bmi-height-in"
                  type="number"
                  min="0"
                  max="11"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  className="input-field tabular-nums"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="bmi-weight" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Weight ({unit === 'metric' ? 'kg' : 'lbs'})
            </label>
            <input
              id="bmi-weight"
              type="number"
              min="20"
              max="770"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="input-field tabular-nums"
              placeholder={unit === 'metric' ? '72' : '158'}
              required
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full">
          Calculate BMI
        </button>
      </form>

      {result && !result.error && (
        <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Your Body Mass Index
              </p>
              <p className={`font-display text-5xl font-extrabold tabular-nums ${theme.text}`}>
                {result.value}
              </p>
            </div>
            <span className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${theme.badge}`}>
              {result.category}
            </span>
          </div>

          {/* Visual Spectrum Bar */}
          <div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-zinc-800">
              <div className="absolute inset-0 grid grid-cols-4">
                <div className="bg-sky-500/75" />
                <div className="bg-emerald-500/80" />
                <div className="bg-amber-500/80" />
                <div className="bg-rose-500/80" />
              </div>
              <div
                className="absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md transition-all duration-500"
                style={{ left: `${result.gaugePercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] font-medium text-zinc-500 tabular-nums">
              <span>Under (&lt;18.5)</span>
              <span>Healthy (18.5–24.9)</span>
              <span>Over (25–29.9)</span>
              <span>Obese (30+)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <p className="text-zinc-400">Healthy Range</p>
              <p className="mt-1 font-semibold text-white tabular-nums">
                {unit === 'metric'
                  ? `${result.minHealthyKg}–${result.maxHealthyKg} kg`
                  : `${Math.round(kgToLbs(result.minHealthyKg))}–${Math.round(kgToLbs(result.maxHealthyKg))} lbs`}
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <p className="text-zinc-400">Profile Context</p>
              <p className="mt-1 font-semibold text-white">{gender} • Screening metric</p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-zinc-300">{result.tip}</p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button type="button" onClick={handleSave} className="btn-secondary flex-1 py-2 text-xs">
              <Save className="h-3.5 w-3.5" />
              Save Snapshot
            </button>
            {compact && (
              <Link
                to="/tools"
                onClick={closeBMIModal}
                className="btn-primary flex-1 py-2 text-xs"
              >
                Full Macro Suite
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
