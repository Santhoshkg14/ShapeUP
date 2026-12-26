import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, FileText } from 'lucide-react';

export function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>
      <div className="surface-card mt-5 space-y-6 p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-7 w-7 text-emerald-400" />
          <h1 className="font-display text-4xl font-extrabold uppercase text-white">
            Privacy Policy
          </h1>
        </div>
        <p className="text-xs text-zinc-400">Last updated: December 2026</p>

        <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
          <p>
            ShapeUP is a client-side static fitness web application hosted on GitHub Pages. We value
            your privacy and do not operate tracking servers or sell personal information.
          </p>
          <h2 className="font-semibold text-white">1. Local Browser Storage</h2>
          <p className="text-zinc-400">
            Features including your workout checkmarks, working weight logs, BMI snapshots, water
            intake tracker, habit grid, grocery list, saved inquiries, and local member profile are
            stored exclusively inside your device&apos;s <code className="text-zinc-200">localStorage</code>.
            Clearing your browser storage removes all saved data immediately.
          </p>
          <h2 className="font-semibold text-white">2. Uploaded Photos</h2>
          <p className="text-zinc-400">
            Images selected in the ShapeUP Progress Card Studio are rendered locally via the HTML5{' '}
            <code className="text-zinc-200">&lt;canvas&gt;</code> API and are never uploaded to any
            external server or third-party AI API.
          </p>
          <h2 className="font-semibold text-white">3. External Fonts &amp; Hosting</h2>
          <p className="text-zinc-400">
            This site loads Google Fonts and is hosted by GitHub Pages, which may log standard
            server access requests in accordance with their respective privacy policies.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>
      <div className="surface-card mt-5 space-y-6 p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <FileText className="h-7 w-7 text-orange-400" />
          <h1 className="font-display text-4xl font-extrabold uppercase text-white">
            Terms &amp; Fitness Disclaimer
          </h1>
        </div>
        <p className="text-xs text-zinc-400">Last updated: December 2026</p>

        <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
          <h2 className="font-semibold text-white">1. Informational Purpose Only</h2>
          <p className="text-zinc-400">
            All workout routines, exercise cues, nutrition examples, BMI/TDEE/1RM calculations, and
            hydration estimates provided on ShapeUP are for general educational and informational
            purposes only and do not constitute medical advice.
          </p>
          <h2 className="font-semibold text-white">2. Consult a Healthcare Professional</h2>
          <p className="text-zinc-400">
            Always consult a qualified physician or registered dietitian before beginning any new
            exercise or nutrition program, especially if you have pre-existing medical conditions,
            injuries, or dietary restrictions.
          </p>
          <h2 className="font-semibold text-white">3. Train Safely</h2>
          <p className="text-zinc-400">
            Stop immediately if you experience sharp pain, dizziness, or unusual shortness of
            breath. Prioritize proper technique, appropriate warm-ups, and controlled loading.
          </p>
        </div>
      </div>
    </div>
  );
}
