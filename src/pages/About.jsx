import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  HeartPulse,
  Target,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { assetUrl } from '../utils/assets';
import { FAQS } from '../data/fitnessData';
import SectionHeader from '../components/ui/SectionHeader';
import { useApp } from '../context/AppContext';

const VALUES = [
  {
    icon: Dumbbell,
    title: 'Strength-First Foundation',
    desc: 'Every plan centers around timeless compound lifts and balanced isolation work for sustainable muscle and joint resilience.',
  },
  {
    icon: HeartPulse,
    title: 'Realistic Nutrition',
    desc: 'No crash diets or banning your favorite meals. High-protein templates built around everyday foods you enjoy.',
  },
  {
    icon: Target,
    title: 'Measurable Consistency',
    desc: 'Track reps, weights, water, habits, and trends in one clean space so small daily wins add up to real transformation.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest & Private',
    desc: 'Zero hidden paywalls, zero spammy popups, and zero cloud tracking—your progress lives directly inside your browser.',
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(0);
  const { openBookingModal } = useApp();

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8">
      {/* Intro Split */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 p-2 shadow-2xl">
            <img
              src={assetUrl('Santhosh.jpg')}
              alt="Santhosh Kumar — creator of ShapeUP"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="About ShapeUP"
            title="Built For Lifters Who"
            highlight="Show Up"
            subtitle="ShapeUP is your destination for clear workout structure, smart nutrition tools, and practical progress tracking—created by Santhosh Kumar."
          />
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            Most fitness websites bury simple principles beneath noisy ads, confusing jargon, and
            cookie-cutter hype. ShapeUP was built to do the opposite: give you the exact 4-day
            split, form cues, calorie math, and daily habit tools needed to transform your physique
            and mindset with clarity.
          </p>
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
            Whether you are walking into the gym for day one or chasing new personal records after
            years of lifting, consistency beats perfection every single time.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/fitness" className="btn-primary">
              Explore the Workout Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button type="button" onClick={openBookingModal} className="btn-secondary">
              <Calendar className="h-4 w-4 text-orange-400" />
              Book A Free Session
            </button>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section>
        <SectionHeader
          eyebrow="Coaching Philosophy"
          title="Four Pillars Of"
          highlight="Lasting Change"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="surface-card-hover p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow="FAQ"
          title="Common"
          highlight="Questions"
          subtitle="Quick answers on training, progression, nutrition, and privacy."
        />

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? 'border-orange-500/40 bg-zinc-900/90'
                    : 'border-white/10 bg-zinc-900/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 flex-shrink-0 text-orange-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
