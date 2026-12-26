import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Dumbbell,
  Flame,
  Calculator,
  Apple,
  TrendingUp,
  CheckCircle2,
  Quote,
  ShieldCheck,
  Sparkles,
  Scale,
} from 'lucide-react';
import { assetUrl } from '../utils/assets';
import { PROGRAMS, TESTIMONIALS } from '../data/fitnessData';
import SectionHeader from '../components/ui/SectionHeader';
import ShareCardStudio from '../components/features/ShareCardStudio';
import { useApp } from '../context/AppContext';

const STATS = [
  { value: '4-Day', label: 'Structured Strength Split' },
  { value: '35+', label: 'Curated Exercises & Cues' },
  { value: '4 Tools', label: 'BMI, TDEE, 1RM & Water' },
  { value: '100%', label: 'Free & Private Local Logs' },
];

const PILLARS = [
  {
    icon: Dumbbell,
    title: 'Interactive Workout Hub',
    desc: 'Track sets, log working weights, tick off exercises, and run a built-in rest timer with audio alerts.',
    to: '/fitness',
    cta: 'Open Workout Plan',
  },
  {
    icon: Calculator,
    title: 'Smart Fitness Suite',
    desc: 'Accurate BMI spectrum, Mifflin-St Jeor TDEE macros, Epley 1RM zones, and daily hydration tracker.',
    to: '/tools',
    cta: 'Launch Calculators',
  },
  {
    icon: Apple,
    title: 'Veg & Non-Veg Nutrition',
    desc: 'Practical high-protein Indian & global meal templates, protein food database, and smart grocery list.',
    to: '/nutrition',
    cta: 'Explore Meal Plans',
  },
  {
    icon: TrendingUp,
    title: 'Transformation Tracker',
    desc: 'Log weight trends on a live chart, build weekly habit streaks, and follow a clear 12-week roadmap.',
    to: '/transform',
    cta: 'Start Tracking',
  },
];

export default function Home() {
  const { openBookingModal, openBMIModal } = useApp();

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src={assetUrl('Bar.jpeg')}
          alt="Loaded barbell on dark gym floor"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/70 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/55 to-transparent" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <span className="eyebrow">
              <Flame className="h-3.5 w-3.5" />
              Elevate Your Training • ShapeUP v2
            </span>
            <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-7xl">
              Build Strength.
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
                Shape Your Future.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Your complete, distraction-free fitness platform by Santhosh Kumar—combining a proven
              4-day lifting split, smart calorie &amp; macro tools, realistic meal guides, and
              personal progress tracking.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/fitness" className="btn-primary px-6 py-3.5 text-sm">
                Start 4-Day Plan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={openBookingModal}
                className="btn-secondary px-6 py-3.5 text-sm"
              >
                <Calendar className="h-4 w-4 text-orange-400" />
                Book A Free Session
              </button>
              <button
                type="button"
                onClick={openBMIModal}
                className="btn-secondary px-5 py-3.5 text-sm"
              >
                <Scale className="h-4 w-4 text-emerald-400" />
                Quick BMI
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                No subscriptions or hidden walls
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-orange-400" />
                Saves your logs privately offline
              </span>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-md sm:p-5"
              >
                <p className="font-display text-3xl font-extrabold text-white tabular-nums sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Everything You Need"
          title="One Platform For"
          highlight="Real Results"
          subtitle="Stop jumping between messy spreadsheets and scattered calculators. Every workout, macro target, and milestone lives cleanly inside ShapeUP."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="surface-card-hover group flex flex-col p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 transition group-hover:translate-x-1">
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* COACH / FOUNDER SPOTLIGHT */}
      <section className="border-y border-white/10 bg-zinc-900/35 bg-grid-pattern">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-orange-500/25 via-transparent to-amber-400/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 p-2 shadow-2xl">
                  <img
                    src={assetUrl('Santhosh.jpg')}
                    alt="Santhosh Kumar training at the gym"
                    className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
                  />
                  <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/15 bg-zinc-950/85 p-3.5 backdrop-blur-md">
                    <p className="font-display text-xl font-bold uppercase tracking-wide text-white">
                      Santhosh Kumar
                    </p>
                    <p className="text-xs font-medium text-orange-400">
                      Creator of ShapeUP • Strength &amp; Consistency Focus
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <SectionHeader
                align="left"
                eyebrow="Step Into The Fitness Revolution"
                title="Built Around"
                highlight="Discipline That Lasts"
                subtitle="ShapeUP started as a personal training system and grew into an open, modern fitness hub. No fads or impossible routines—just clear programming, honest nutrition, and habits that compound."
              />

              <ul className="grid gap-3.5 sm:grid-cols-2">
                {[
                  'Join a mindset of focused, consistent lifters.',
                  'Break plateaus with progressive overload tracking.',
                  'Fuel recovery with high-protein everyday meals.',
                  'Measure what matters—strength, habits & trends.',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-950/60 p-4 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/about" className="btn-secondary">
                  Read Our Story
                </Link>
                <button type="button" onClick={openBMIModal} className="btn-primary">
                  Open BMI Calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING PROGRAMS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            align="left"
            eyebrow="Goal Tracks"
            title="Pick Your"
            highlight="Training Focus"
            subtitle="Every program pairs smoothly with the ShapeUP 4-day split and our built-in macro calculator."
          />
          <Link to="/fitness" className="btn-secondary self-start sm:self-auto">
            View Full Split
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PROGRAMS.map((p, idx) => (
            <div key={p.id} className="surface-card-hover relative overflow-hidden p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                    Track 0{idx + 1} • {p.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-3xl font-extrabold uppercase text-white">
                    {p.title}
                  </h3>
                </div>
                <span className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-1 text-[11px] font-semibold text-zinc-300">
                  {p.sessions}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="font-medium text-emerald-400">{p.calories}</span>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-semibold text-zinc-200 transition hover:text-orange-400"
                >
                  Calculate Targets <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL VISUAL SPLIT BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          <Link
            to="/nutrition"
            className="group relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10"
          >
            <img
              src={assetUrl('images/fitness-nutrition.jpg')}
              alt="High protein meal prep bowl and shaker bottle"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-7">
              <span className="eyebrow w-fit">Fuel Smart</span>
              <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                Veg &amp; Non-Veg Meal Guides
              </h3>
              <p className="mt-2 max-w-md text-sm text-zinc-300">
                High-protein templates, searchable food macros, and a saved grocery checklist.
              </p>
            </div>
          </Link>

          <Link
            to="/transform"
            className="group relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10"
          >
            <img
              src={assetUrl('images/fitness-transform.jpg')}
              alt="Athlete preparing for a heavy deadlift"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-7">
              <span className="eyebrow w-fit">12-Week Roadmap</span>
              <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                Track Weight &amp; Habit Streaks
              </h3>
              <p className="mt-2 max-w-md text-sm text-zinc-300">
                Visualize progress trends, build daily discipline streaks, and reach your target.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* WORKING PROGRESS CARD STUDIO (REPLACES BROKEN REPLICATE API) */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ShareCardStudio />
      </section>

      {/* COMMUNITY STORIES */}
      <section className="border-t border-white/10 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Community Highlights"
            title="Consistent Work."
            highlight="Real Stories."
            subtitle="What matters most is showing up week after week with a clear plan."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="surface-card flex flex-col p-6">
                <Quote className="h-7 w-7 text-orange-500/70" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-emerald-400">{t.goal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-orange-950/50 p-8 text-center sm:p-14">
          <img
            src={assetUrl('ShapeUP.jpg')}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow">Your Journey Starts Today</span>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase text-white sm:text-6xl">
              Ready To <span className="text-orange-400">Transform</span> Your Life?
            </h2>
            <p className="mt-4 text-sm text-zinc-300 sm:text-base">
              Dive into the interactive 4-day workout split, dial in your nutrition numbers, or book
              a free session to map out your next 12 weeks.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/fitness" className="btn-primary px-7 py-3.5">
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={openBookingModal}
                className="btn-secondary px-7 py-3.5"
              >
                Book Free Session
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
