import { useEffect, useRef, useState } from 'react';
import {
  Film,
  Music,
  Pause,
  Play,
  RotateCcw,
  VolumeX,
} from 'lucide-react';
import { NICHES, NicheId } from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

export type ReelStyleId = 'lanzamiento' | 'cambio' | 'catalogo';

interface ReelVideoStudioProps {
  selectedNiche: NicheId;
  onSelectNiche: (id: NicheId) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

const REEL_STYLES: { id: ReelStyleId; label: string; hook: string; mid: string; cta: string }[] = [
  {
    id: 'lanzamiento',
    label: 'Lanzamiento',
    hook: 'Nuevo ingreso en tienda',
    mid: 'Diseños listos cada semana',
    cta: 'Pídelo directo por WhatsApp',
  },
  {
    id: 'cambio',
    label: 'Antes y Después',
    hook: '¿Tu feed se ve improvisado?',
    mid: 'Mira el cambio con Clic Social',
    cta: 'Tu marca más profesional',
  },
  {
    id: 'catalogo',
    label: 'Catálogo Express',
    hook: 'Precios claros al instante',
    mid: 'Elige desde el celular',
    cta: 'Link en nuestra bio',
  },
];

const DURATION_SEC = 9;

export function ReelVideoStudio({
  selectedNiche,
  onSelectNiche,
  musicPlaying,
  onToggleMusic,
}: ReelVideoStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const elapsedRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [reelStyle, setReelStyle] = useState<ReelStyleId>('lanzamiento');
  const [elapsedSec, setElapsedSec] = useState(0);

  const activeNiche = NICHES.find((n) => n.id === selectedNiche) ?? NICHES[0];
  const activeTemplate =
    REEL_STYLES.find((s) => s.id === reelStyle) ?? REEL_STYLES[0];

  // Preload active niche image into HTMLImageElement for 60fps canvas rendering
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = activeNiche.image;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [activeNiche.image]);

  // Animation loop for the 9:16 vertical Reel Video canvas
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let lastUiSync = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlaying) {
        elapsedRef.current = (elapsedRef.current + dt) % DURATION_SEC;
        if (now - lastUiSync > 90) {
          lastUiSync = now;
          setElapsedSec(elapsedRef.current);
        }
      }

      const nextTime = elapsedRef.current;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.clearRect(0, 0, w, h);

          // Gradient backdrop matching Clic Social palette
          const grad = ctx.createLinearGradient(0, 0, w, h);
          grad.addColorStop(0, '#9D2FFF');
          grad.addColorStop(0.55, '#5B37E5');
          grad.addColorStop(1, '#3B82F6');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          const sceneIndex = Math.min(2, Math.floor(nextTime / 3));
          const sceneProgress = (nextTime % 3) / 3;

          // Draw photo card with smooth Ken Burns zoom
          const img = imgRef.current;
          const cardX = 24;
          const cardY = 82;
          const cardW = w - 48;
          const cardH = 350;

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cardX, cardY, cardW, cardH, 24);
          ctx.clip();

          if (img && img.complete && img.naturalWidth > 0) {
            const zoom = 1 + sceneProgress * 0.08 + sceneIndex * 0.03;
            const aspectImg = img.naturalWidth / img.naturalHeight;
            const aspectBox = cardW / cardH;
            let drawW = cardW * zoom;
            let drawH = cardH * zoom;
            if (aspectImg > aspectBox) {
              drawH = cardH * zoom;
              drawW = drawH * aspectImg;
            } else {
              drawW = cardW * zoom;
              drawH = drawW / aspectImg;
            }
            const dx = cardX + (cardW - drawW) / 2;
            const dy = cardY + (cardH - drawH) / 2;
            ctx.drawImage(img, dx, dy, drawW, drawH);
          } else {
            ctx.fillStyle = '#FFE5D0';
            ctx.fillRect(cardX, cardY, cardW, cardH);
          }

          // Subtle lower dark scrim inside photo card
          const scrim = ctx.createLinearGradient(0, cardY + cardH * 0.45, 0, cardY + cardH);
          scrim.addColorStop(0, 'rgba(14, 18, 56, 0)');
          scrim.addColorStop(1, 'rgba(14, 18, 56, 0.85)');
          ctx.fillStyle = scrim;
          ctx.fillRect(cardX, cardY, cardW, cardH);
          ctx.restore();

          // Crisp neo-pop border around photo
          ctx.strokeStyle = '#0E1238';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.roundRect(cardX, cardY, cardW, cardH, 24);
          ctx.stroke();

          // Top Brand Pill
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.roundRect(24, 26, 175, 36, 18);
          ctx.fill();
          ctx.strokeStyle = '#0E1238';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = '#0E1238';
          ctx.font = '700 14px Outfit, sans-serif';
          ctx.fillText(activeNiche.brandName, 38, 49);

          // Scene pill badge
          ctx.fillStyle = sceneIndex === 0 ? '#FF78C4' : sceneIndex === 1 ? '#9DF3E2' : '#FFE5D0';
          ctx.beginPath();
          ctx.roundRect(w - 118, 26, 94, 36, 18);
          ctx.fill();
          ctx.strokeStyle = '#0E1238';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = '#0E1238';
          ctx.font = '800 12px Outfit, sans-serif';
          ctx.fillText(`ESCENA 0${sceneIndex + 1}`, w - 103, 49);

          // Kinetic Bottom Banner Card
          const headline =
            sceneIndex === 0
              ? activeTemplate.hook
              : sceneIndex === 1
                ? activeTemplate.mid
                : activeTemplate.cta;

          const slideOffset = Math.max(0, 1 - sceneProgress * 4) * 18;
          ctx.fillStyle = sceneIndex === 1 ? '#9DF3E2' : sceneIndex === 2 ? '#FF78C4' : '#FFE5D0';
          ctx.beginPath();
          ctx.roundRect(24, 456 + slideOffset, w - 48, 134, 22);
          ctx.fill();
          ctx.strokeStyle = '#0E1238';
          ctx.lineWidth = 4;
          ctx.stroke();

          ctx.fillStyle = '#0E1238';
          ctx.font = '800 22px Outfit, sans-serif';
          const words = headline.split(' ');
          let line1 = '';
          let line2 = '';
          words.forEach((word) => {
            if ((line1 + ' ' + word).trim().length <= 21) {
              line1 = (line1 + ' ' + word).trim();
            } else {
              line2 = (line2 + ' ' + word).trim();
            }
          });
          ctx.fillText(line1, 42, 502 + slideOffset);
          if (line2) {
            ctx.fillText(line2, 42, 530 + slideOffset);
          }

          ctx.font = '700 13px DM Sans, sans-serif';
          ctx.fillStyle = 'rgba(14,18,56,0.78)';
          ctx.fillText(`${activeNiche.handle} · Clic Social`, 42, 566 + slideOffset);
        }
      }

      if (isPlaying) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    isPlaying,
    activeNiche.brandName,
    activeNiche.handle,
    activeTemplate.hook,
    activeTemplate.mid,
    activeTemplate.cta,
  ]);

  const progressPct = (elapsedSec / DURATION_SEC) * 100;
  const formattedSec = Math.floor(elapsedSec).toString().padStart(2, '0');

  return (
    <section id="videos" className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-white text-[#0E1238] p-6 sm:p-8 clic-card-frame">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Reel Controls & Templates */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] inline-flex items-center gap-1.5">
                <Film className="w-4 h-4" />
                <span>Reels y Videos Animados · Vista previa en vivo</span>
              </p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0E1238] mt-1">
                Creamos tus Reels cortos con música para Instagram y TikTok
              </h3>
              <p className="text-sm sm:text-base text-[#0E1238]/80 mt-2 leading-relaxed">
                Prueba en vivo cómo animamos las fotos de tu emprendimiento con texto en movimiento, ritmo alegre y llamado a la acción.
              </p>
            </div>

            {/* Template Switcher */}
            <div className="space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-wide text-[#0E1238]/70">
                1. Elige el estilo de video:
              </p>
              <div className="flex flex-wrap gap-2">
                {REEL_STYLES.map((style) => {
                  const active = style.id === reelStyle;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setReelStyle(style.id);
                        elapsedRef.current = 0;
                        setElapsedSec(0);
                        setIsPlaying(true);
                      }}
                      className={`clic-btn-neo px-4 py-2.5 rounded-xl text-xs sm:text-sm font-display font-bold border-2 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#9DF3E2] text-[#0E1238] border-[#0E1238] shadow-[0_3px_0_#0E1238]'
                          : 'bg-[#FAF7FF] text-[#0E1238] border-[#0E1238]/25 hover:border-[#0E1238]'
                      }`}
                    >
                      {style.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Niche Switcher */}
            <div className="space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-wide text-[#0E1238]/70">
                2. Cambia la foto del rubro:
              </p>
              <div className="flex flex-wrap gap-2">
                {NICHES.map((niche) => {
                  const active = niche.id === activeNiche.id;
                  return (
                    <button
                      key={niche.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectNiche(niche.id);
                      }}
                      className={`clic-btn-neo px-4 py-2 rounded-xl text-xs font-display font-bold border-2 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FF78C4] text-[#0E1238] border-[#0E1238] shadow-[0_3px_0_#0E1238]'
                          : 'bg-white text-[#0E1238] border-[#0E1238]/25 hover:border-[#0E1238]'
                      }`}
                    >
                      {niche.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transport Controls + Music + Progress Bar */}
            <div className="rounded-2xl bg-[#F3EDFF] border-2 border-[#0E1238] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setIsPlaying((prev) => !prev);
                    }}
                    className="clic-btn-neo inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1238] text-white font-display font-bold text-xs sm:text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#FF78C4]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>Pausar video</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Reproducir video</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      elapsedRef.current = 0;
                      setElapsedSec(0);
                      setIsPlaying(true);
                    }}
                    className="clic-btn-neo inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#0E1238] border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238]"
                    aria-label="Reiniciar video"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMusic}
                    aria-pressed={musicPlaying}
                    className={`clic-btn-neo inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-display font-bold border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238] ${
                      musicPlaying ? 'bg-[#9DF3E2] text-[#0E1238]' : 'bg-white text-[#0E1238]'
                    }`}
                  >
                    {musicPlaying ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    <span>{musicPlaying ? 'Música del video activa' : 'Poner música al video'}</span>
                  </button>
                </div>

                <span className="font-mono text-xs font-bold tabular-nums text-[#0E1238]">
                  00:{formattedSec} / 00:0{DURATION_SEC}
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-white border border-[#0E1238] overflow-hidden">
                <div
                  className="h-full bg-[#FF78C4] transition-[width] duration-75"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: 9:16 Vertical Canvas Reel Player */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[270px] rounded-[2.25rem] bg-[#0E1238] p-2.5 shadow-[0_8px_0_#6D28D9] border-2 border-[#0E1238]">
              <canvas
                ref={canvasRef}
                width={360}
                height={620}
                className="w-full h-auto rounded-[1.75rem] block bg-[#5B37E5]"
                aria-label={`Video animado de ejemplo para ${activeNiche.brandName}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
