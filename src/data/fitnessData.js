// Complete ShapeUP fitness data — preserves all original ShapeUP 4-day split exercises
// enriched with sets, reps, rest, equipment, cues, nutrition, recovery & FAQs.

export const WORKOUT_DAYS = [
  {
    id: 'day1',
    dayLabel: 'Day 01',
    title: 'Chest & Triceps',
    shortTitle: 'Push A',
    subtitle: 'Pressing power, upper-chest fullness, and horseshoe triceps definition.',
    duration: '55–70 min',
    focus: ['Chest', 'Triceps'],
    level: 'All Levels',
    accent: 'from-orange-500/20 to-amber-500/5',
    exercises: [
      { id: 'd1-1', name: 'Barbell / Dumbbell Flat Bench Press', muscle: 'Chest', equipment: 'Barbell / Dumbbell', sets: 4, reps: '6–10', rest: 120, cue: 'Retract shoulder blades, drive feet into the floor, lower smoothly to mid-chest.' },
      { id: 'd1-2', name: 'Barbell / Dumbbell Incline Press', muscle: 'Chest', equipment: 'Barbell / Dumbbell', sets: 4, reps: '8–12', rest: 90, cue: 'Set bench to 30° for upper chest focus; control the eccentric for 2 seconds.' },
      { id: 'd1-3', name: 'Pec Deck Fly', muscle: 'Chest', equipment: 'Machine', sets: 3, reps: '12–15', rest: 60, cue: 'Keep a slight elbow bend and squeeze hard at the center for 1 full second.' },
      { id: 'd1-4', name: 'Cable Cross-Over Fly', muscle: 'Chest', equipment: 'Cable', sets: 3, reps: '12–15', rest: 60, cue: 'Step forward into tension; sweep arms down and across without shrugging.' },
      { id: 'd1-5', name: 'Dumbbell Pullover', muscle: 'Chest', equipment: 'Dumbbell', sets: 3, reps: '10–12', rest: 60, cue: 'Maintain soft elbows and breathe deep into the stretch over your head.' },
      { id: 'd1-6', name: 'Barbell Skull Crusher', muscle: 'Triceps', equipment: 'Barbell', sets: 3, reps: '10–12', rest: 75, cue: 'Keep upper arms angled slightly back to maintain constant triceps tension.' },
      { id: 'd1-7', name: 'Barbell / Rope Pushdown', muscle: 'Triceps', equipment: 'Cable', sets: 3, reps: '12–15', rest: 60, cue: 'Pin elbows to your ribs; split the rope outward at full extension.' },
      { id: 'd1-8', name: 'Dumbbell Kickback', muscle: 'Triceps', equipment: 'Dumbbell', sets: 3, reps: '12–15', rest: 45, cue: 'Hinge cleanly and extend only from the elbow—avoid swinging the shoulder.' },
      { id: 'd1-9', name: 'Dips', muscle: 'Triceps', equipment: 'Bodyweight', sets: 3, reps: 'AMRAP (8–15)', rest: 90, cue: 'Stay slightly upright to bias triceps; stop just below parallel to protect shoulders.' },
    ],
  },
  {
    id: 'day2',
    dayLabel: 'Day 02',
    title: 'Lat & Biceps',
    shortTitle: 'Pull',
    subtitle: 'Wide V-taper back thickness paired with balanced arm strength and peak.',
    duration: '55–70 min',
    focus: ['Back / Lats', 'Biceps'],
    level: 'All Levels',
    accent: 'from-sky-500/20 to-cyan-500/5',
    exercises: [
      { id: 'd2-1', name: 'Lat Pulldown', muscle: 'Back / Lats', equipment: 'Cable', sets: 4, reps: '8–12', rest: 90, cue: 'Pull elbows down toward your pockets; avoid excessive backward lean.' },
      { id: 'd2-2', name: 'Close-Grip Lat Pulldown', muscle: 'Back / Lats', equipment: 'Cable', sets: 3, reps: '10–12', rest: 75, cue: 'Chest tall, draw the handle to upper sternum to maximize lower-lat stretch.' },
      { id: 'd2-3', name: 'One-Arm Dumbbell Row', muscle: 'Back / Lats', equipment: 'Dumbbell', sets: 4, reps: '10–12 / side', rest: 75, cue: 'Brace your torso firmly; pull in an arc toward your hip, not straight up.' },
      { id: 'd2-4', name: 'T-Bar / Barbell Row', muscle: 'Back / Lats', equipment: 'Barbell', sets: 4, reps: '8–10', rest: 90, cue: 'Hold a neutral spine and pause briefly at the top squeeze.' },
      { id: 'd2-5', name: 'Cable Pullover', muscle: 'Back / Lats', equipment: 'Cable', sets: 3, reps: '12–15', rest: 60, cue: 'Keep arms nearly straight and sweep down using only your lats.' },
      { id: 'd2-6', name: 'Barbell Curl / Seated Incline Curl', muscle: 'Biceps', equipment: 'Barbell / Dumbbell', sets: 4, reps: '8–12', rest: 75, cue: 'Lock elbows at your sides and lower slowly without using momentum.' },
      { id: 'd2-7', name: 'Hammer Curl', muscle: 'Biceps', equipment: 'Dumbbell', sets: 3, reps: '10–12', rest: 60, cue: 'Neutral grip builds the brachialis and adds upper-arm thickness.' },
      { id: 'd2-8', name: 'Rope Biceps Curl', muscle: 'Biceps', equipment: 'Cable', sets: 3, reps: '12–15', rest: 60, cue: 'Flare wrists gently outward at the top for a strong peak contraction.' },
      { id: 'd2-9', name: 'Preacher Curl', muscle: 'Biceps', equipment: 'Barbell / Machine', sets: 3, reps: '10–12', rest: 60, cue: 'Stop just short of lockout at the bottom to keep tension safe on the tendon.' },
    ],
  },
  {
    id: 'day3',
    dayLabel: 'Day 03',
    title: 'Legs & Abs',
    shortTitle: 'Lower + Core',
    subtitle: 'Foundational lower-body power, balanced leg development, and resilient core.',
    duration: '60–75 min',
    focus: ['Legs', 'Abs'],
    level: 'All Levels',
    accent: 'from-emerald-500/20 to-teal-500/5',
    exercises: [
      { id: 'd3-1', name: 'Smith Machine Squat / Hack Squat', muscle: 'Legs', equipment: 'Machine', sets: 4, reps: '8–12', rest: 120, cue: 'Brace core before descending; drive evenly through mid-foot and heel.' },
      { id: 'd3-2', name: 'Leg Press', muscle: 'Legs', equipment: 'Machine', sets: 4, reps: '10–12', rest: 105, cue: 'Lower until thighs reach ~90° without lifting your lower back off the pad.' },
      { id: 'd3-3', name: 'Leg Curl', muscle: 'Legs', equipment: 'Machine', sets: 3, reps: '12–15', rest: 60, cue: 'Pause briefly in the shortened position to fully fire the hamstrings.' },
      { id: 'd3-4', name: 'Leg Extension', muscle: 'Legs', equipment: 'Machine', sets: 3, reps: '12–15', rest: 60, cue: 'Control the lowering phase for 2–3 seconds for intense quad tension.' },
      { id: 'd3-5', name: 'Calf Raise', muscle: 'Legs', equipment: 'Machine / Bodyweight', sets: 4, reps: '15–20', rest: 45, cue: 'Full 1-second stretch at the bottom and crisp pause at the very top.' },
      { id: 'd3-6', name: 'Plank', muscle: 'Abs', equipment: 'Bodyweight', sets: 3, reps: '45–60 sec', rest: 45, cue: 'Tuck pelvis slightly, squeeze glutes, and keep your neck neutral.' },
      { id: 'd3-7', name: 'Crunches', muscle: 'Abs', equipment: 'Bodyweight', sets: 3, reps: '15–20', rest: 45, cue: 'Curl ribs toward hips smoothly instead of pulling on your neck.' },
      { id: 'd3-8', name: 'Leg Raises', muscle: 'Abs', equipment: 'Bodyweight', sets: 3, reps: '12–15', rest: 45, cue: 'Press lower back gently into the floor and lower legs under control.' },
      { id: 'd3-9', name: 'Oblique Crunch', muscle: 'Abs', equipment: 'Bodyweight', sets: 3, reps: '15 / side', rest: 45, cue: 'Rotate through your ribcage and exhale forcefully at the top squeeze.' },
    ],
  },
  {
    id: 'day4',
    dayLabel: 'Day 04',
    title: 'Shoulders & Forearms',
    shortTitle: 'Delts + Grip',
    subtitle: '3D capped deltoids, posture-saving rear delts, and vice-strong grip.',
    duration: '50–65 min',
    focus: ['Shoulders', 'Forearms'],
    level: 'All Levels',
    accent: 'from-violet-500/20 to-fuchsia-500/5',
    exercises: [
      { id: 'd4-1', name: 'Dumbbell / Machine Shoulder Press', muscle: 'Shoulders', equipment: 'Dumbbell / Machine', sets: 4, reps: '8–12', rest: 90, cue: 'Press slightly forward of the midline with elbows tucked at ~30°.' },
      { id: 'd4-2', name: 'Lateral Raises', muscle: 'Shoulders', equipment: 'Dumbbell', sets: 4, reps: '12–15', rest: 60, cue: 'Lead gently with the elbows out in the scapular plane; zero body swing.' },
      { id: 'd4-3', name: 'Front Raises', muscle: 'Shoulders', equipment: 'Dumbbell', sets: 3, reps: '12–15', rest: 60, cue: 'Raise smoothly to eye level and stop momentum at the bottom.' },
      { id: 'd4-4', name: 'Reverse Pec Deck', muscle: 'Shoulders', equipment: 'Machine', sets: 3, reps: '12–15', rest: 60, cue: 'Sweep arms wide with minimal trap shrug to isolate rear delts.' },
      { id: 'd4-5', name: 'Rope Face Pull', muscle: 'Shoulders', equipment: 'Cable', sets: 3, reps: '15–20', rest: 60, cue: 'Pull toward your forehead while externally rotating thumbs backward.' },
      { id: 'd4-6', name: 'Dumbbell / Barbell Shrugs', muscle: 'Shoulders', equipment: 'Barbell / Dumbbell', sets: 4, reps: '12–15', rest: 60, cue: 'Lift straight up, hold for a full second, and lower slowly—no rolling.' },
      { id: 'd4-7', name: 'Forearms Bar Machine (Wrist Roller)', muscle: 'Forearms', equipment: 'Machine', sets: 3, reps: '2–3 rounds', rest: 60, cue: 'Roll smoothly forward and backward keeping shoulders relaxed.' },
      { id: 'd4-8', name: 'Dumbbell Wrist Curl', muscle: 'Forearms', equipment: 'Dumbbell', sets: 3, reps: '15–20', rest: 45, cue: 'Rest forearms firmly on a bench or thighs and curl through full wrist range.' },
    ],
  },
];

export const WEEKLY_SCHEDULE = [
  { day: 'Mon', title: 'Chest & Triceps', type: 'Strength', link: 'day1' },
  { day: 'Tue', title: 'Lat & Biceps', type: 'Strength', link: 'day2' },
  { day: 'Wed', title: 'Active Recovery + 10k Steps', type: 'Recovery', link: null },
  { day: 'Thu', title: 'Legs & Abs', type: 'Strength', link: 'day3' },
  { day: 'Fri', title: 'Shoulders & Forearms', type: 'Strength', link: 'day4' },
  { day: 'Sat', title: 'Cardio & Mobility Flow (30 min)', type: 'Cardio', link: null },
  { day: 'Sun', title: 'Full Rest & Meal Prep', type: 'Rest', link: null },
];

export const WARMUP_ROUTINE = [
  { name: 'Light Treadmill / Cycling', duration: '5 min', note: 'Raise core temperature and heart rate gently.' },
  { name: 'Arm Circles & Band Pull-Aparts', duration: '2 × 15', note: 'Prime shoulder joints and rotator cuffs.' },
  { name: 'Thoracic Spine Rotations', duration: '10 / side', note: 'Improve upper-back mobility for pressing & rowing.' },
  { name: 'Bodyweight Squats + Hip Openers', duration: '2 × 12', note: 'Lubricate hips, knees, and ankles.' },
  { name: '2 Ramp-Up Sets (First Lift)', duration: '50% & 75%', note: 'Rehearse clean technique before working sets.' },
];

export const COOLDOWN_ROUTINE = [
  { name: 'Slow Walk / Deep Nasal Breathing', duration: '3 min', note: 'Down-regulate heart rate and nervous system.' },
  { name: 'Doorway Chest & Shoulder Stretch', duration: '45 sec / side', note: 'Counter tight pressing posture.' },
  { name: 'Overhead Lat & Triceps Stretch', duration: '45 sec / side', note: 'Restore overhead reach and arm length.' },
  { name: 'Hamstring & Hip Flexor Stretch', duration: '60 sec / side', note: 'Reduce lower-back tension after leg day.' },
];

export const PROGRAMS = [
  {
    id: 'fat-loss',
    title: 'Fat Loss & Conditioning',
    tag: '8–12 Weeks',
    calories: 'Mild Deficit (-400 kcal)',
    sessions: '4× Lifting + 2× Cardio',
    desc: 'Preserve hard-earned lean muscle while shedding stubborn body fat through structured lifting and daily step goals.',
  },
  {
    id: 'hypertrophy',
    title: 'Lean Muscle Builder',
    tag: '12 Weeks',
    calories: 'Small Surplus (+250 kcal)',
    sessions: '4-Day ShapeUP Split',
    desc: 'Progressive overload across chest, back, legs, and shoulders designed for clean symmetry and visible hypertrophy.',
  },
  {
    id: 'strength',
    title: 'Strength & Performance',
    tag: '10 Weeks',
    calories: 'Maintenance / Surplus',
    sessions: 'Compound Focus',
    desc: 'Master big barbell mechanics, build denser connective strength, and steadily push your estimated 1RM numbers higher.',
  },
  {
    id: 'recomp',
    title: 'Body Recomposition',
    tag: 'Ongoing',
    calories: 'Maintenance + High Protein',
    sessions: '4× Lifting + Mobility',
    desc: 'The sustainable sweet spot: lean out and build athletic tone simultaneously without crash dieting.',
  },
];

export const MEAL_PLANS = {
  cut: {
    label: 'Fat Loss (~1,800 kcal)',
    proteinTarget: '135–155 g protein/day',
    nonVeg: [
      { meal: 'Breakfast', time: '8:00 AM', items: '3 whole eggs + 2 egg whites scramble, 2 whole-wheat toast slices, black coffee & berries', cal: 410, p: 30, c: 34, f: 16 },
      { meal: 'Lunch', time: '1:00 PM', items: '150 g grilled chicken breast, 150 g cooked rice/roti, large cucumber-tomato salad, curd', cal: 520, p: 46, c: 54, f: 11 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: '1 scoop whey protein in water + 1 medium banana or apple', cal: 225, p: 25, c: 28, f: 2 },
      { meal: 'Dinner', time: '8:00 PM', items: '160 g grilled fish or chicken stir-fry, sautéed broccoli & bell peppers, small sweet potato', cal: 460, p: 42, c: 34, f: 16 },
      { meal: 'Evening Optional', time: '9:30 PM', items: '150 g low-fat Greek yogurt / hung curd with cinnamon', cal: 130, p: 14, c: 8, f: 3 },
    ],
    veg: [
      { meal: 'Breakfast', time: '8:00 AM', items: '50 g oats cooked with skim milk, 1 scoop whey/plant protein, chia seeds & sliced apple', cal: 430, p: 32, c: 52, f: 9 },
      { meal: 'Lunch', time: '1:00 PM', items: '120 g low-fat paneer bhurji, 2 multigrain rotis, dal bowl & fresh green salad', cal: 520, p: 34, c: 50, f: 18 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: '50 g boiled soy chunks chaat with lemon, onion & coriander + 1 banana', cal: 265, p: 26, c: 32, f: 2 },
      { meal: 'Dinner', time: '8:00 PM', items: '150 g grilled tofu & vegetable stir-fry, quinoa or brown rice (120 g cooked), mint raita', cal: 430, p: 29, c: 42, f: 14 },
      { meal: 'Evening Optional', time: '9:30 PM', items: '150 g hung curd / Greek yogurt with roasted flaxseeds', cal: 140, p: 14, c: 8, f: 5 },
    ],
  },
  recomp: {
    label: 'Maintenance (~2,200 kcal)',
    proteinTarget: '145–165 g protein/day',
    nonVeg: [
      { meal: 'Breakfast', time: '8:00 AM', items: '3 whole eggs omelette with spinach, 50 g oats with milk & honey, handful of almonds', cal: 560, p: 32, c: 54, f: 22 },
      { meal: 'Lunch', time: '1:00 PM', items: '180 g chicken breast curry, 220 g cooked basmati rice, mixed veggies & curd bowl', cal: 670, p: 52, c: 76, f: 14 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: '1 scoop whey smoothie with banana, peanut butter (1 tbsp) & milk', cal: 340, p: 30, c: 34, f: 10 },
      { meal: 'Dinner', time: '8:00 PM', items: '180 g grilled salmon/rohu or lean chicken, 2 whole-wheat rotis, roasted zucchini & salad', cal: 590, p: 44, c: 48, f: 22 },
    ],
    veg: [
      { meal: 'Breakfast', time: '8:00 AM', items: 'High-protein besan/moong chilla (2 large) + 100 g paneer stuffing + mint chutney & fruit', cal: 540, p: 34, c: 54, f: 19 },
      { meal: 'Lunch', time: '1:00 PM', items: 'Rajma or chole bowl, 180 g rice, 120 g grilled paneer tikka & cucumber raita', cal: 690, p: 36, c: 82, f: 20 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: '1 scoop protein shake + 1 banana + roasted chana (30 g)', cal: 340, p: 31, c: 44, f: 4 },
      { meal: 'Dinner', time: '8:00 PM', items: '60 g soy chunks pulao with veggies, thick yellow dal & Greek yogurt bowl', cal: 590, p: 44, c: 68, f: 12 },
    ],
  },
  bulk: {
    label: 'Lean Bulk (~2,750 kcal)',
    proteinTarget: '160–185 g protein/day',
    nonVeg: [
      { meal: 'Breakfast', time: '8:00 AM', items: '4 eggs scrambled with cheese, 70 g oats with milk, banana & 1 tbsp peanut butter', cal: 760, p: 40, c: 76, f: 30 },
      { meal: 'Lunch', time: '1:00 PM', items: '200 g chicken breast, 280 g cooked rice, dal, avocado/olive oil drizzle & salad', cal: 810, p: 58, c: 96, f: 18 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: 'Whey shake (1.5 scoops), 2 bananas, 40 g rolled oats blended with milk', cal: 520, p: 42, c: 72, f: 6 },
      { meal: 'Dinner', time: '8:00 PM', items: '200 g chicken or fish, 3 whole-wheat rotis, sautéed veggies & curd bowl', cal: 660, p: 48, c: 70, f: 18 },
    ],
    veg: [
      { meal: 'Breakfast', time: '8:00 AM', items: '80 g oats, 300 ml milk, 1.5 scoops protein, banana, walnuts & 1 tbsp peanut butter', cal: 750, p: 46, c: 86, f: 24 },
      { meal: 'Lunch', time: '1:00 PM', items: '150 g paneer curry, 250 g cooked rice, 1 bowl thick dal, curd & salad', cal: 820, p: 40, c: 94, f: 28 },
      { meal: 'Pre-Workout / Snack', time: '4:30 PM', items: '60 g soy chunks stir-fry + 2 peanut butter whole-wheat toast slices', cal: 500, p: 39, c: 54, f: 14 },
      { meal: 'Dinner', time: '8:00 PM', items: '180 g tofu bhurji, 3 multigrain rotis, chole/lentil soup & Greek yogurt', cal: 670, p: 42, c: 76, f: 20 },
    ],
  },
};

export const PROTEIN_FOODS = [
  { name: 'Chicken Breast (cooked)', type: 'Non-Veg', per: '100 g', cal: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: 'Whole Eggs', type: 'Non-Veg', per: '2 large (~100 g)', cal: 143, protein: 12.6, carbs: 0.7, fat: 9.5 },
  { name: 'Egg Whites', type: 'Non-Veg', per: '100 g', cal: 52, protein: 10.9, carbs: 0.7, fat: 0.2 },
  { name: 'Fish (Salmon / Tilapia avg)', type: 'Non-Veg', per: '100 g', cal: 145, protein: 24, carbs: 0, fat: 5 },
  { name: 'Soy Chunks (dry)', type: 'Veg', per: '50 g', cal: 172, protein: 26, carbs: 16.5, fat: 0.3 },
  { name: 'Whey Protein Isolate', type: 'Veg', per: '1 scoop (30 g)', cal: 115, protein: 25, carbs: 2, fat: 1 },
  { name: 'Paneer (low-fat)', type: 'Veg', per: '100 g', cal: 185, protein: 20, carbs: 3, fat: 10 },
  { name: 'Tofu (extra firm)', type: 'Veg', per: '100 g', cal: 144, protein: 17, carbs: 3, fat: 8.7 },
  { name: 'Greek Yogurt / Hung Curd', type: 'Veg', per: '100 g', cal: 97, protein: 10, carbs: 4, fat: 5 },
  { name: 'Lentils / Dal (cooked)', type: 'Veg', per: '100 g', cal: 116, protein: 9, carbs: 20, fat: 0.4 },
  { name: 'Roasted Chana (Chickpeas)', type: 'Veg', per: '100 g', cal: 369, protein: 19, carbs: 58, fat: 5 },
  { name: 'Rolled Oats (dry)', type: 'Veg', per: '100 g', cal: 389, protein: 16.9, carbs: 66, fat: 6.9 },
];

export const GROCERY_LIST = [
  { category: 'Proteins', items: ['Chicken breast / fish / lean meat', 'Whole eggs & egg whites', 'Paneer / extra-firm tofu', 'Soy chunks & lentils (dal)', 'Greek yogurt / curd', 'Whey or plant protein'] },
  { category: 'Smart Carbs', items: ['Rolled oats', 'Basmati or brown rice', 'Whole-wheat atta / multigrain bread', 'Sweet potatoes', 'Bananas & seasonal berries'] },
  { category: 'Healthy Fats', items: ['Natural peanut butter', 'Almonds & walnuts', 'Chia / flaxseeds', 'Extra-virgin olive oil or ghee (measured)'] },
  { category: 'Greens & Hydration', items: ['Spinach, broccoli & bell peppers', 'Cucumbers, tomatoes & lemons', 'Electrolytes / rock salt', 'Green tea / black coffee'] },
];

export const TRANSFORMATION_PHASES = [
  {
    phase: 'Phase 01',
    weeks: 'Weeks 1–4',
    title: 'Foundation & Habit Lock',
    desc: 'Build unbeatable consistency. Nail exercise technique, hit 8,000+ daily steps, establish sleep rhythm, and track protein daily.',
    goals: ['4 lifting sessions every week', 'Dial in form & tempo on every lift', 'Consistent 2.5–3 L water intake', 'Log baseline weight & measurements'],
  },
  {
    phase: 'Phase 02',
    weeks: 'Weeks 5–8',
    title: 'Progressive Overload & Shape',
    desc: 'Turn habits into measurable change. Add reps or small weight jumps weekly while keeping nutrition steady and recovery tight.',
    goals: ['Beat previous week reps/weights', '1.6–2.0 g protein per kg bodyweight', '2× weekly conditioning/cardio', 'Mid-point photo & progress review'],
  },
  {
    phase: 'Phase 03',
    weeks: 'Weeks 9–12',
    title: 'Peak Condition & Lifestyle',
    desc: 'Refine aesthetics and lock in long-term sustainability. Review 12-week trends and seamlessly plan your next training block.',
    goals: ['Fine-tune calories by ±150 kcal if stalled', 'Test estimated 1RM progress', 'Maintain 7–8 hours quality sleep', 'Set next 12-week milestone'],
  },
];

export const HABIT_LIST = [
  { id: 'workout', label: 'Workout Completed', short: 'Train' },
  { id: 'protein', label: 'Protein Target Hit', short: 'Protein' },
  { id: 'water', label: '3L+ Water Intake', short: 'Water' },
  { id: 'steps', label: '8k–10k Steps', short: 'Steps' },
  { id: 'sleep', label: '7–8 hrs Sleep', short: 'Sleep' },
];

export const TESTIMONIALS = [
  {
    name: 'Karthik R.',
    goal: 'Lost 9.5 kg in 14 weeks',
    quote: 'The 4-day ShapeUP split finally stopped me from program-hopping. Having sets, cues, and a rest timer in one place made every gym session focused.',
  },
  {
    name: 'Priya S.',
    goal: 'Strength & Recomp',
    quote: 'The veg meal plans and TDEE calculator made hitting my protein realistic with everyday Indian food. Energy levels are the best they have ever been.',
  },
  {
    name: 'Arjun M.',
    goal: 'Lean Muscle Gain (+4 kg)',
    quote: 'Simple, distraction-free, and built by someone who actually trains. Tracking my weekly weights and streak right inside the site kept me accountable.',
  },
];

export const FAQS = [
  {
    q: 'Is the 4-day ShapeUP split suitable for beginners?',
    a: 'Yes! Start with lighter weights focusing on full range of motion and controlled tempo. Do 2–3 sets per exercise in your first 2 weeks, then build up to the listed 3–4 working sets.',
  },
  {
    q: 'How often should I increase the weights?',
    a: 'Use double progression: when you can complete every set at the top of the rep range with clean form (e.g., 4×12), increase the load by 1.25–2.5 kg next session and build back up.',
  },
  {
    q: 'Where is my workout log, weight history, and account stored?',
    a: 'All your ShapeUP tracking data (completed workouts, logged weights, BMI history, water tracker, habits, and demo profile) is stored privately inside your browser using localStorage—no server uploads or fees.',
  },
  {
    q: 'Do I need supplements like whey or creatine?',
    a: 'No supplement is mandatory. Whole foods come first. Whey protein is simply a convenient option to hit your daily protein target, and hydration plus 7–8 hours of sleep deliver massive results.',
  },
  {
    q: 'How do I pick between Fat Loss, Recomposition, and Lean Bulk?',
    a: 'Visit the Tools page to calculate your TDEE and BMI. Choose Fat Loss if you want visible leaning out, Recomposition if you are near your target weight and want to trade fat for muscle, or Lean Bulk to prioritize strength and size.',
  },
];
