import { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';

const PRESETS = [30, 60, 90, 120];

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore audio context block
  }
}

export default function RestTimer({ externalTrigger }) {
  const [duration, setDuration] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (externalTrigger && externalTrigger.key !== lastTriggerRef.current) {
      lastTriggerRef.current = externalTrigger.key;
      setDuration(externalTrigger.seconds);
      setSecondsLeft(externalTrigger.seconds);
      setRunning(true);
    }
  }, [externalTrigger]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (soundOn) playBeep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, soundOn]);

  const selectPreset = (sec) => {
    setDuration(sec);
    setSecondsLeft(sec);
    setRunning(false);
  };

  const reset = () => {
    setSecondsLeft(duration);
    setRunning(false);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const progress = duration > 0 ? ((duration - secondsLeft) / duration) * 100 : 0;

  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
            <Timer className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-white">Rest Timer</h3>
            <p className="text-[11px] text-zinc-400">Stay tight between sets</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSoundOn((v) => !v)}
          aria-label={soundOn ? 'Mute timer alert' : 'Unmute timer alert'}
          className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition hover:text-white"
        >
          {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Display */}
      <div className="my-5 text-center">
        <p
          className={`font-display text-6xl font-extrabold tracking-wide tabular-nums ${
            secondsLeft === 0 ? 'text-emerald-400' : running ? 'text-orange-400' : 'text-white'
          }`}
        >
          {mins}:{secs}
        </p>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        {secondsLeft === 0 && (
          <p className="mt-2 text-xs font-semibold text-emerald-400">Rest complete — next set!</p>
        )}
      </div>

      {/* Presets */}
      <div className="grid grid-cols-4 gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => selectPreset(p)}
            className={`rounded-lg border py-1.5 text-xs font-semibold tabular-nums transition ${
              duration === p
                ? 'border-orange-500/50 bg-orange-500/15 text-orange-300'
                : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
            }`}
          >
            {p}s
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => {
            if (secondsLeft === 0) setSecondsLeft(duration);
            setRunning((r) => !r);
          }}
          className="btn-primary flex-1 py-2.5 text-xs"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start Rest'}
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset timer"
          className="btn-secondary px-3.5 py-2.5 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
