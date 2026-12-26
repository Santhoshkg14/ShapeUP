import { useState, useRef, useEffect, useCallback } from 'react';
import { Upload, Download, Sparkles, Image as ImageIcon, RotateCcw } from 'lucide-react';
import { assetUrl } from '../../utils/assets';
import { useApp } from '../../context/AppContext';

const THEMES = [
  { id: 'ember', label: 'Obsidian Ember', accent: '#f97316', accent2: '#fbbf24', shade: 'rgba(9,9,11,0.72)' },
  { id: 'emerald', label: 'Pulse Emerald', accent: '#10b981', accent2: '#34d399', shade: 'rgba(6,24,18,0.72)' },
  { id: 'steel', label: 'Minimal Steel', accent: '#e4e4e7', accent2: '#a1a1aa', shade: 'rgba(9,9,11,0.76)' },
];

export default function ShareCardStudio() {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(assetUrl('Santhosh.jpg'));
  const [athleteName, setAthleteName] = useState('YOUR NAME');
  const [goalBadge, setGoalBadge] = useState('DAY 01 • UNSTOPPABLE');
  const [headline, setHeadline] = useState('BUILT NOT GIVEN');
  const [themeId, setThemeId] = useState('ember');
  const [contrast, setContrast] = useState(112);
  const [ready, setReady] = useState(false);
  const { showToast } = useApp();

  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const renderPoster = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 900;
    const H = 1125;
    canvas.width = W;
    canvas.height = H;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Background fill
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, W, H);

      // Cover-crop uploaded photo
      const imgRatio = img.width / img.height;
      const canvasRatio = W / H;
      let drawW = W;
      let drawH = H;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawH = H;
        drawW = img.width * (H / img.height);
        offsetX = (W - drawW) / 2;
      } else {
        drawW = W;
        drawH = img.height * (W / img.width);
        offsetY = (H - drawH) * 0.25;
      }

      ctx.save();
      ctx.filter = `contrast(${contrast}%) saturate(108%) brightness(92%)`;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();

      // Dramatic dark gradient overlay
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(9,9,11,0.55)');
      grad.addColorStop(0.45, 'rgba(9,9,11,0.12)');
      grad.addColorStop(0.75, activeTheme.shade);
      grad.addColorStop(1, 'rgba(9,9,11,0.95)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Editorial border frame
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, W - 72, H - 72);

      // Top Brand Header
      ctx.fillStyle = activeTheme.accent;
      ctx.fillRect(68, 72, 10, 44);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 40px "Barlow Condensed", Inter, sans-serif';
      ctx.fillText('SHAPEUP', 92, 106);

      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText('FITNESS STUDIO', 92, 132);

      // Right date badge
      const dateStr = new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).toUpperCase();
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText(dateStr, W - 68, 102);
      ctx.textAlign = 'left';

      // Bottom Pill Badge
      const badgeText = (goalBadge || 'COMMITTED TO PROGRESS').toUpperCase().slice(0, 32);
      ctx.font = '700 20px Inter, sans-serif';
      const bw = Math.min(W - 140, ctx.measureText(badgeText).width + 44);
      ctx.fillStyle = activeTheme.accent;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(68, H - 310, bw, 44, 22);
      } else {
        ctx.rect(68, H - 310, bw, 44);
      }
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.fillText(badgeText, 90, H - 281);

      // Main Headline
      const headText = (headline || 'BUILT NOT GIVEN').toUpperCase().slice(0, 26);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 84px "Barlow Condensed", Inter, sans-serif';
      ctx.fillText(headText, 68, H - 178, W - 136);

      // Divider
      const lineGrad = ctx.createLinearGradient(68, 0, 420, 0);
      lineGrad.addColorStop(0, activeTheme.accent);
      lineGrad.addColorStop(1, activeTheme.accent2);
      ctx.fillStyle = lineGrad;
      ctx.fillRect(68, H - 145, 220, 5);

      // Athlete Name & Footer Tag
      ctx.fillStyle = '#f4f4f5';
      ctx.font = '700 28px Inter, sans-serif';
      ctx.fillText((athleteName || 'ATHLETE').toUpperCase().slice(0, 28), 68, H - 92);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '500 18px Inter, sans-serif';
      ctx.fillText('shapeup • keep showing up', W - 68, H - 94);
      ctx.textAlign = 'left';

      setReady(true);
    };
    img.src = imageSrc;
  }, [imageSrc, athleteName, goalBadge, headline, activeTheme, contrast]);

  useEffect(() => {
    renderPoster();
  }, [renderPoster]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageSrc(reader.result);
        showToast('Photo loaded into your Fitness Poster Studio!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !ready) return;
    try {
      const link = document.createElement('a');
      link.download = `shapeup-card-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Fitness share card downloaded!');
    } catch {
      showToast('Upload your own photo to enable PNG export.', 'error');
    }
  };

  const handleReset = () => {
    setImageSrc(assetUrl('Santhosh.jpg'));
    setAthleteName('YOUR NAME');
    setGoalBadge('DAY 01 • UNSTOPPABLE');
    setHeadline('BUILT NOT GIVEN');
    setThemeId('ember');
    setContrast(112);
  };

  return (
    <div className="surface-card overflow-hidden p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              New • 100% In-Browser Studio
            </span>
            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
              Create Your ShapeUP <span className="text-orange-400">Progress Card</span>
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Upload any workout photo, customize your headline, badge, and cinematic grading, then
              download a share-ready poster in seconds—processed privately right in your browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary text-xs"
            >
              <Upload className="h-4 w-4 text-orange-400" />
              Upload Your Photo
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="card-name" className="mb-1 block text-xs font-medium text-zinc-300">
                Your Name
              </label>
              <input
                id="card-name"
                type="text"
                maxLength={28}
                value={athleteName}
                onChange={(e) => setAthleteName(e.target.value)}
                className="input-field py-2.5"
              />
            </div>
            <div>
              <label htmlFor="card-badge" className="mb-1 block text-xs font-medium text-zinc-300">
                Milestone Badge
              </label>
              <input
                id="card-badge"
                type="text"
                maxLength={32}
                value={goalBadge}
                onChange={(e) => setGoalBadge(e.target.value)}
                className="input-field py-2.5"
              />
            </div>
          </div>

          <div>
            <label htmlFor="card-headline" className="mb-1 block text-xs font-medium text-zinc-300">
              Poster Headline
            </label>
            <input
              id="card-headline"
              type="text"
              maxLength={26}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="input-field py-2.5"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-xs font-medium text-zinc-300">Color Grade</span>
              <div className="flex flex-wrap gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                      themeId === t.id
                        ? 'border-orange-500/60 bg-white/10 text-white'
                        : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                    {t.label.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="card-contrast"
                className="mb-1.5 flex justify-between text-xs font-medium text-zinc-300"
              >
                <span>Punch / Contrast</span>
                <span className="text-orange-400 tabular-nums">{contrast}%</span>
              </label>
              <input
                id="card-contrast"
                type="range"
                min="85"
                max="150"
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>
          </div>

          <button type="button" onClick={handleDownload} className="btn-primary w-full sm:w-auto">
            <Download className="h-4 w-4" />
            Download HD PNG Card
          </button>
        </div>

        {/* Live Canvas Preview */}
        <div className="flex flex-col items-center lg:col-span-6">
          <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl">
            <canvas ref={canvasRef} className="block h-auto w-full" />
            {!ready && (
              <div className="flex aspect-[4/5] items-center justify-center text-zinc-500">
                <ImageIcon className="h-8 w-8" />
              </div>
            )}
          </div>
          <p className="mt-3 text-[11px] text-zinc-500">
            Live 4:5 portrait preview • Ideal for Instagram &amp; WhatsApp stories
          </p>
        </div>
      </div>
    </div>
  );
}
