import { useState, useMemo } from 'react';
import {
  Apple,
  Search,
  CheckCircle2,
  Circle,
  RotateCcw,
  ShoppingBasket,
  Utensils,
  Flame,
} from 'lucide-react';
import { MEAL_PLANS, PROTEIN_FOODS, GROCERY_LIST } from '../data/fitnessData';
import { assetUrl } from '../utils/assets';
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage';
import SectionHeader from '../components/ui/SectionHeader';
import { useApp } from '../context/AppContext';

export default function Nutrition() {
  const [goal, setGoal] = useState('cut');
  const [diet, setDiet] = useState('nonVeg');
  const [foodQuery, setFoodQuery] = useState('');
  const [foodType, setFoodType] = useState('All');
  const [groceryChecked, setGroceryChecked] = useState(() =>
    readStorage(STORAGE_KEYS.GROCERY, {})
  );
  const { showToast } = useApp();

  const plan = MEAL_PLANS[goal];
  const meals = plan[diet];
  const totals = meals.reduce(
    (acc, m) => ({
      cal: acc.cal + m.cal,
      p: acc.p + m.p,
      c: acc.c + m.c,
      f: acc.f + m.f,
    }),
    { cal: 0, p: 0, c: 0, f: 0 }
  );

  const filteredFoods = useMemo(() => {
    const q = foodQuery.trim().toLowerCase();
    return PROTEIN_FOODS.filter((f) => {
      const okType = foodType === 'All' || f.type === foodType;
      const okQuery = !q || f.name.toLowerCase().includes(q);
      return okType && okQuery;
    });
  }, [foodQuery, foodType]);

  const toggleGrocery = (item) => {
    const next = { ...groceryChecked, [item]: !groceryChecked[item] };
    setGroceryChecked(next);
    writeStorage(STORAGE_KEYS.GROCERY, next);
  };

  const resetGrocery = () => {
    setGroceryChecked({});
    writeStorage(STORAGE_KEYS.GROCERY, {});
    showToast('Grocery list reset.', 'info');
  };

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={assetUrl('images/fitness-nutrition.jpg')}
          alt="Balanced athletic meal prep bowl"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="Nutrition & Fuel"
            title="Eat Smart."
            highlight="Recover Stronger."
            subtitle="Practical, sustainable sample meal plans tailored for Indian & global kitchens—complete with Vegetarian and Non-Vegetarian swaps, protein database, and grocery checklist."
          />

          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              { label: 'Protein Rule', value: '1.6–2.0 g / kg', note: 'Supports lean muscle' },
              { label: 'Plate Balance', value: '40 / 35 / 25', note: 'Carb / Protein / Fat vibe' },
              { label: 'Hydration Base', value: '2.5–3.5 L', note: 'Adjust for sweat loss' },
            ].map((stat) => (
              <div key={stat.label} className="surface-card p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-zinc-400">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-12 sm:px-6 lg:px-8">
        {/* MEAL PLANS */}
        <section>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase text-white">
                <Utensils className="h-6 w-6 text-orange-400" />
                Sample Daily Meal Plan
              </h2>
              <p className="text-sm text-zinc-400">
                {plan.label} • <span className="text-emerald-400">{plan.proteinTarget}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900 p-1">
                {[
                  { id: 'cut', label: 'Fat Loss' },
                  { id: 'recomp', label: 'Maintain' },
                  { id: 'bulk', label: 'Lean Bulk' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      goal === g.id ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900 p-1">
                {[
                  { id: 'nonVeg', label: 'Non-Veg' },
                  { id: 'veg', label: 'Vegetarian' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDiet(d.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      diet === d.id ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {meals.map((m) => (
              <div key={m.meal} className="surface-card-hover p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                      {m.time}
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {m.meal}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950 px-3 py-1 text-xs font-bold text-white tabular-nums">
                    <Flame className="h-3.5 w-3.5 text-orange-400" />
                    {m.cal} kcal
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{m.items}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold tabular-nums">
                  <span className="rounded-lg bg-orange-500/15 px-2.5 py-1 text-orange-300">
                    P: {m.p}g
                  </span>
                  <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 text-sky-300">
                    C: {m.c}g
                  </span>
                  <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-amber-300">
                    F: {m.f}g
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm">
            <span className="font-semibold text-emerald-200">Estimated Daily Total</span>
            <div className="flex flex-wrap gap-4 font-bold text-white tabular-nums">
              <span>{totals.cal} kcal</span>
              <span className="text-orange-300">Protein {totals.p}g</span>
              <span className="text-sky-300">Carbs {totals.c}g</span>
              <span className="text-amber-300">Fat {totals.f}g</span>
            </div>
          </div>
        </section>

        {/* PROTEIN FOOD DATABASE */}
        <section className="surface-card p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase text-white">
                <Apple className="h-6 w-6 text-emerald-400" />
                High-Protein Food Reference
              </h2>
              <p className="text-xs text-zinc-400">Approximate macros per serving listed.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={foodQuery}
                  onChange={(e) => setFoodQuery(e.target.value)}
                  placeholder="Filter food..."
                  className="input-field py-2 pl-9 text-xs sm:w-48"
                />
              </div>
              {['All', 'Veg', 'Non-Veg'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFoodType(t)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    foodType === t
                      ? 'border-orange-500/60 bg-orange-500/15 text-orange-300'
                      : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-950 text-[11px] uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Food</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Serving</th>
                  <th className="px-4 py-3">Calories</th>
                  <th className="px-4 py-3">Protein</th>
                  <th className="px-4 py-3">Carbs</th>
                  <th className="px-4 py-3">Fat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-zinc-950/60">
                {filteredFoods.map((f) => (
                  <tr key={f.name} className="hover:bg-white/[0.03]">
                    <td className="px-4 py-3 font-semibold text-white">{f.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          f.type === 'Veg'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {f.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-400">{f.per}</td>
                    <td className="px-4 py-3 text-zinc-200 tabular-nums">{f.cal}</td>
                    <td className="px-4 py-3 font-bold text-orange-400 tabular-nums">{f.protein}g</td>
                    <td className="px-4 py-3 text-sky-300 tabular-nums">{f.carbs}g</td>
                    <td className="px-4 py-3 text-amber-300 tabular-nums">{f.fat}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SMART GROCERY CHECKLIST */}
        <section className="surface-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase text-white">
                <ShoppingBasket className="h-6 w-6 text-orange-400" />
                Smart Grocery Checklist
              </h2>
              <p className="text-xs text-zinc-400">Tap items as you shop—saved in your browser.</p>
            </div>
            <button type="button" onClick={resetGrocery} className="btn-secondary py-2 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Checks
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GROCERY_LIST.map((cat) => (
              <div
                key={cat.category}
                className="rounded-2xl border border-white/10 bg-zinc-950/75 p-4"
              >
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-400">
                  {cat.category}
                </h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => {
                    const checked = Boolean(groceryChecked[item]);
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => toggleGrocery(item)}
                          className="flex w-full items-start gap-2.5 text-left text-xs transition"
                        >
                          {checked ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 flex-shrink-0 text-zinc-600" />
                          )}
                          <span className={checked ? 'text-zinc-500 line-through' : 'text-zinc-200'}>
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
