import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Music,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import { ClicSocialLogo } from './ClicSocialLogo';
import { ResilientImage } from './ResilientImage';
import {
  ANTES_AMATEUR_IMAGE,
  NICHES,
  NicheExample,
  NicheId,
} from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

interface HeroSectionProps {
  selectedNiche: NicheId;
  onSelectNiche: (id: NicheId) => void;
  onOpenCatalog: (niche: NicheExample) => void;
  viewMode: 'despues' | 'antes';
  onChangeViewMode: (mode: 'despues' | 'antes') => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

export function HeroSection({
  selectedNiche,
  onSelectNiche,
  onOpenCatalog,
  viewMode,
  onChangeViewMode,
  musicPlaying,
  onToggleMusic,
}: HeroSectionProps) {
  const activeNiche = NICHES.find((n) => n.id === selectedNiche) ?? NICHES[0];

  return (
    <section
      id="inicio"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#5CE1E6]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#FF78C4]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Logo, Pitch Headline & Single Primary CTA + Music Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6 text-center lg:text-left"
        >
          <div className="flex justify-center lg:justify-start">
            <ClicSocialLogo variant="full" />
          </div>

          <p className="text-sm sm:text-base font-medium tracking-wide text-[#9DF3E2]">
            Todo en uno · Precios accesibles · Trato cercano
          </p>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.1] tracking-tight text-white max-w-xl mx-auto lg:mx-0">
            Hacemos que tu negocio se vea tan bien como lo que vende.
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Diseño en Canva a medida, gestión semanal de redes y página web catálogo
            para emprendedores que quieren transmitir confianza desde el primer clic.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
            <a
              href="#prueba-gratis"
              onClick={() => soundEngine.playClick()}
              className="clic-btn-neo inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#9DF3E2] text-[#0E1238] font-display font-extrabold text-base border-2 border-[#0E1238] shadow-[0_5px_0_#0E1238] hover:bg-[#b5f8ec] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Pedir diseño de muestra gratis</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCatalog(activeNiche);
              }}
              className="clic-btn-neo inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/15 text-white font-display font-semibold text-sm border-2 border-white/75 hover:bg-white/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5CE1E6]"
            >
              <span>Ver demo de web ($50)</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicPlaying}
              className={`clic-btn-neo inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-display font-bold border-2 whitespace-nowrap shrink-0 ${
                musicPlaying
                  ? 'bg-[#FF78C4] text-[#0E1238] border-[#0E1238] shadow-[0_4px_0_#0E1238]'
                  : 'bg-[#27105E]/70 text-white border-white/60 hover:bg-white/20'
              }`}
            >
              {musicPlaying ? (
                <>
                  <Music className="w-4 h-4" />
                  <span>Música activa</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Poner musiquita</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-white/80 pt-1">
            Geovanna Loor Aviles · Negocios Internacionales · ECOTEC · Guayaquil
          </p>
        </motion.div>

        {/* Right: Interactive Before/After Instagram Feed Simulator (Photos on ALL tiles) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="bg-white text-[#0E1238] rounded-[2rem] p-5 sm:p-6 clic-card-frame">
            {/* Simulator Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#0E1238]/10">
              <div>
                <p className="text-xs font-bold text-[#6D28D9]">
                  Comparador interactivo
                </p>
                <p className="font-display font-bold text-base sm:text-lg text-[#0E1238]">
                  ¿Cómo cambia tu Instagram?
                </p>
              </div>

              {/* Antes / Después Toggle */}
              <div
                role="group"
                aria-label="Comparar antes y después"
                className="inline-flex items-center p-1 rounded-xl bg-[#F3EDFF] border-2 border-[#0E1238]"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onChangeViewMode('antes');
                  }}
                  className={`clic-btn-neo px-3.5 py-2 rounded-lg text-xs font-display font-bold whitespace-nowrap shrink-0 ${
                    viewMode === 'antes'
                      ? 'bg-[#0E1238] text-white'
                      : 'text-[#0E1238] hover:bg-white/60'
                  }`}
                >
                  Antes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onChangeViewMode('despues');
                  }}
                  className={`clic-btn-neo px-3.5 py-2 rounded-lg text-xs font-display font-bold whitespace-nowrap shrink-0 ${
                    viewMode === 'despues'
                      ? 'bg-[#FF78C4] text-[#0E1238] border border-[#0E1238]'
                      : 'text-[#0E1238] hover:bg-white/60'
                  }`}
                >
                  Con Clic Social
                </button>
              </div>
            </div>

            {/* Niche Selector */}
            <div className="flex flex-wrap items-center gap-2 py-3.5">
              {NICHES.map((niche) => {
                const isSelected = niche.id === activeNiche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectNiche(niche.id);
                    }}
                    className={`clic-btn-neo px-3.5 py-2 rounded-xl text-xs font-display font-bold border-2 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#9DF3E2] text-[#0E1238] border-[#0E1238] shadow-[0_2px_0_#0E1238]'
                        : 'bg-white text-[#0E1238]/75 border-[#0E1238]/20 hover:border-[#0E1238]'
                    }`}
                  >
                    {niche.label}
                  </button>
                );
              })}
            </div>

            {/* Simulated Instagram Profile Box */}
            {viewMode === 'antes' ? (
              <div className="rounded-2xl bg-[#F4F4F5] border-2 border-dashed border-[#0E1238]/35 p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-400 grayscale contrast-75 shrink-0">
                      <ResilientImage
                        src={ANTES_AMATEUR_IMAGE}
                        alt="Foto de perfil sin iluminación ni identidad visual"
                        className="w-full h-full object-cover"
                        fallbackLabel="?"
                      />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-zinc-700">
                        {activeNiche.handle}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Sin biografía clara ni enlace
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-lg">
                    Imagen improvisada
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 italic bg-white p-3 rounded-xl border border-zinc-200">
                  "{activeNiche.beforeCaption}"
                </p>

                {/* ALL 3 ANTES TILES WITH REAL UNPOLISHED PHOTOS */}
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { tag: 'Sin luz', pos: 'object-center' },
                    { tag: 'Desordenado', pos: 'object-right-top scale-110' },
                    { tag: 'Sin precio', pos: 'object-left-bottom' },
                  ].map((item) => (
                    <div
                      key={item.tag}
                      className="relative aspect-square rounded-xl border border-zinc-400 overflow-hidden"
                    >
                      <ResilientImage
                        src={ANTES_AMATEUR_IMAGE}
                        alt={`Ejemplo antes: ${item.tag}`}
                        className={`w-full h-full object-cover grayscale-[45%] brightness-75 ${item.pos}`}
                        fallbackLabel={item.tag}
                      />
                      <div className="absolute inset-0 bg-black/45 p-2 flex items-end">
                        <span className="text-[10px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <p className="text-xs font-medium text-rose-800">
                    Resultado: {activeNiche.beforeIssue}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onChangeViewMode('despues');
                    }}
                    className="text-xs font-display font-bold text-[#6D28D9] underline underline-offset-2 whitespace-nowrap shrink-0"
                  >
                    Ver transformación
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#FAF7FF] border-2 border-[#0E1238] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#0E1238] shrink-0">
                      <ResilientImage
                        src={activeNiche.image}
                        alt={activeNiche.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackLabel={activeNiche.brandName}
                      />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-[#0E1238]">
                        {activeNiche.brandName} · {activeNiche.city}
                      </p>
                      <p className="text-xs text-[#6D28D9] font-medium">
                        {activeNiche.handle}
                      </p>
                    </div>
                  </div>

                  {/* Brand Palette Swatches */}
                  <div className="flex items-center gap-1.5" aria-label="Paleta de marca">
                    {activeNiche.palette.map((color) => (
                      <span
                        key={color}
                        className="w-4 h-4 rounded-full border border-[#0E1238]"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#0E1238]/15 p-3 flex items-start justify-between gap-3">
                  <p className="text-xs sm:text-sm font-medium text-[#0E1238]">
                    {activeNiche.afterCaption}
                  </p>
                  <Sparkles className="w-4 h-4 text-[#FF78C4] shrink-0 mt-0.5" />
                </div>

                {/* ALL 3 CON CLIC SOCIAL TILES WITH REAL PHOTOGRAPHY */}
                <div className="grid grid-cols-3 gap-2.5">
                  {activeNiche.posts.map((post) => (
                    <div
                      key={post.title}
                      className="relative aspect-square rounded-xl border-2 border-[#0E1238] overflow-hidden shadow-[0_3px_0_#0E1238]"
                    >
                      <ResilientImage
                        src={post.image}
                        alt={`${post.title} — ${activeNiche.brandName}`}
                        className="w-full h-full object-cover"
                        fallbackLabel={post.title}
                        fallbackBg={post.bg}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1238]/90 via-[#0E1238]/30 to-transparent p-2.5 flex flex-col justify-between text-white">
                        <span
                          className="text-[10px] font-display font-bold uppercase tracking-wide text-[#0E1238] px-1.5 py-0.5 rounded border border-[#0E1238] w-fit"
                          style={{ backgroundColor: post.bg }}
                        >
                          {post.badge}
                        </span>
                        <div>
                          <p className="font-display font-extrabold text-xs leading-tight">
                            {post.title}
                          </p>
                          <p className="text-[10px] opacity-90">{post.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0E1238]">
                    <Check className="w-4 h-4 text-[#0D9488]" />
                    {activeNiche.afterFormat}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenCatalog(activeNiche);
                    }}
                    className="font-display font-bold text-[#6D28D9] hover:text-[#0E1238] underline underline-offset-2 whitespace-nowrap shrink-0"
                  >
                    Abrir web catálogo
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
