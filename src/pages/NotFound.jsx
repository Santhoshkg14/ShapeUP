import { Link } from 'react-router-dom';
import { ArrowLeft, Dumbbell } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/15 text-orange-400">
        <Dumbbell className="h-8 w-8" />
      </div>
      <p className="mt-5 font-display text-7xl font-extrabold text-white">404</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold uppercase text-orange-400">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-zinc-400">
        Looks like that set didn&apos;t rack properly. Head back to the main floor and keep moving.
      </p>
      <Link to="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
