// Pure, validated fitness & nutrition calculation utilities

export function cmToMeters(cm) {
  return cm / 100;
}

export function feetInchesToCm(feet, inches) {
  return (Number(feet) * 12 + Number(inches)) * 2.54;
}

export function lbsToKg(lbs) {
  return lbs * 0.45359237;
}

export function kgToLbs(kg) {
  return kg / 0.45359237;
}

export function calculateBMI(weightKg, heightCm) {
  const w = Number(weightKg);
  const h = Number(heightCm);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return null;
  }
  if (w < 20 || w > 350 || h < 100 || h > 250) {
    return { error: 'Enter realistic values (Height: 100–250 cm, Weight: 20–350 kg).' };
  }

  const hm = cmToMeters(h);
  const value = w / (hm * hm);
  const minHealthyKg = 18.5 * hm * hm;
  const maxHealthyKg = 24.9 * hm * hm;

  let category = '';
  let color = '';
  let tip = '';
  let gaugePercent = 0;

  if (value < 18.5) {
    category = 'Underweight';
    color = 'sky';
    tip = 'Focus on a gentle calorie surplus (+250–400 kcal), compound strength lifts, and 1.6–2.0 g protein per kg.';
    gaugePercent = Math.max(4, Math.min(24, ((value - 12) / (18.5 - 12)) * 25));
  } else if (value < 25) {
    category = 'Healthy Weight';
    color = 'emerald';
    tip = 'Great foundation! Focus on body recomposition, progressive overload, and consistent sleep & hydration.';
    gaugePercent = 25 + ((value - 18.5) / (25 - 18.5)) * 25;
  } else if (value < 30) {
    category = 'Overweight';
    color = 'amber';
    tip = 'Aim for a sustainable 300–500 kcal deficit, 8,000–10,000 daily steps, and 3–4 resistance sessions weekly.';
    gaugePercent = 50 + ((value - 25) / (30 - 25)) * 25;
  } else {
    category = 'Obese';
    color = 'rose';
    tip = 'Prioritize joint-friendly daily movement, whole-food protein at every meal, and consult a healthcare professional.';
    gaugePercent = Math.min(97, 75 + ((value - 30) / 10) * 25);
  }

  return {
    value: Number(value.toFixed(1)),
    category,
    color,
    tip,
    gaugePercent: Number(gaugePercent.toFixed(1)),
    minHealthyKg: Number(minHealthyKg.toFixed(1)),
    maxHealthyKg: Number(maxHealthyKg.toFixed(1)),
  };
}

export const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', desc: 'Desk job, little to no exercise', factor: 1.2 },
  { id: 'light', label: 'Lightly Active', desc: 'Light workouts 1–3 days/week', factor: 1.375 },
  { id: 'moderate', label: 'Moderately Active', desc: 'Training 3–5 days/week', factor: 1.55 },
  { id: 'very', label: 'Very Active', desc: 'Hard training 6–7 days/week', factor: 1.725 },
  { id: 'athlete', label: 'Extra Active', desc: 'Physical job or 2× daily training', factor: 1.9 },
];

export const FITNESS_GOALS = [
  { id: 'cut', label: 'Fat Loss', offset: -450, proteinPerKg: 2.0, fatPct: 0.25, desc: 'Steady ~0.4–0.5 kg/week drop while preserving muscle' },
  { id: 'recomp', label: 'Recomposition', offset: 0, proteinPerKg: 1.9, fatPct: 0.27, desc: 'Maintain weight while building lean muscle & losing fat' },
  { id: 'bulk', label: 'Lean Bulk', offset: 300, proteinPerKg: 1.8, fatPct: 0.25, desc: 'Controlled surplus for clean strength & size gains' },
];

export function calculateTDEE({ gender, age, heightCm, weightKg, activityId, goalId }) {
  const a = Number(age);
  const h = Number(heightCm);
  const w = Number(weightKg);

  if (a < 13 || a > 100 || h < 100 || h > 250 || w < 25 || w > 300) {
    return { error: 'Please enter valid age (13–100), height (100–250 cm), and weight (25–300 kg).' };
  }

  // Mifflin-St Jeor equation
  const bmr =
    gender === 'Female'
      ? 10 * w + 6.25 * h - 5 * a - 161
      : 10 * w + 6.25 * h - 5 * a + 5;

  const activity = ACTIVITY_LEVELS.find((l) => l.id === activityId) || ACTIVITY_LEVELS[2];
  const goal = FITNESS_GOALS.find((g) => g.id === goalId) || FITNESS_GOALS[1];

  const tdee = bmr * activity.factor;
  const targetCalories = Math.max(gender === 'Female' ? 1200 : 1500, Math.round(tdee + goal.offset));

  const proteinG = Math.round(w * goal.proteinPerKg);
  const fatG = Math.round((targetCalories * goal.fatPct) / 9);
  const remainingCals = Math.max(0, targetCalories - proteinG * 4 - fatG * 9);
  const carbsG = Math.round(remainingCals / 4);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories,
    proteinG,
    carbsG,
    fatG,
    proteinPct: Math.round(((proteinG * 4) / targetCalories) * 100),
    carbsPct: Math.round(((carbsG * 4) / targetCalories) * 100),
    fatPct: Math.round(((fatG * 9) / targetCalories) * 100),
    goal,
  };
}

export function calculateOneRepMax(weight, reps) {
  const w = Number(weight);
  const r = Number(reps);
  if (!Number.isFinite(w) || !Number.isFinite(r) || w <= 0 || r < 1 || r > 20) {
    return { error: 'Enter a positive weight and reps between 1 and 20.' };
  }
  // Epley formula (returns exact weight for 1 rep)
  const oneRM = r === 1 ? w : w * (1 + r / 30);
  const zones = [
    { pct: 95, reps: '1–2', purpose: 'Peak Strength' },
    { pct: 90, reps: '3–4', purpose: 'Max Strength' },
    { pct: 85, reps: '5–6', purpose: 'Strength & Density' },
    { pct: 80, reps: '6–8', purpose: 'Hypertrophy & Strength' },
    { pct: 75, reps: '8–10', purpose: 'Muscle Growth' },
    { pct: 70, reps: '10–12', purpose: 'Volume & Endurance' },
    { pct: 60, reps: '15+', purpose: 'Warm-Up / Technique' },
  ].map((z) => ({
    ...z,
    load: Number(((oneRM * z.pct) / 100).toFixed(1)),
  }));

  return {
    oneRM: Number(oneRM.toFixed(1)),
    zones,
  };
}

export function calculateWaterTarget(weightKg, workoutMinutes = 60, hotClimate = false) {
  const w = Number(weightKg);
  if (!Number.isFinite(w) || w < 20 || w > 300) {
    return { error: 'Enter a valid body weight between 20 and 300 kg.' };
  }
  const baseLiters = w * 0.033;
  const exerciseBonus = (Number(workoutMinutes) / 30) * 0.35;
  const climateBonus = hotClimate ? 0.5 : 0;
  const totalLiters = Number((baseLiters + exerciseBonus + climateBonus).toFixed(2));
  const glasses = Math.ceil((totalLiters * 1000) / 250);
  return {
    totalLiters,
    glasses,
    baseLiters: Number(baseLiters.toFixed(2)),
    exerciseBonus: Number(exerciseBonus.toFixed(2)),
    climateBonus,
  };
}
