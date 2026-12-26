import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[10000] flex max-w-sm flex-col gap-2.5"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;

        const accent =
          toast.type === 'error'
            ? 'border-rose-500/40 bg-zinc-900/95 text-rose-200'
            : toast.type === 'info'
            ? 'border-sky-500/40 bg-zinc-900/95 text-sky-200'
            : 'border-emerald-500/40 bg-zinc-900/95 text-emerald-200';

        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md animate-fade-up ${accent}`}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            <span className="flex-1 text-zinc-100">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-zinc-400 transition hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
