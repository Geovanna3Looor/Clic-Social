import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Instagram,
  LayoutGrid,
  MessageSquareText,
  Palette,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  NICHES,
  NicheExample,
  NicheId,
  PROBLEMS,
  SOLUTIONS,
} from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

interface ServiciosShowcaseProps {
  selectedNiche: NicheId;
  onSelectNiche: (id: NicheId) => void;
  onOpenCatalog: (niche: NicheExample) => void;
}

const SOLUTION_ICONS: Record<string, typeof Palette> = {
  diseno: Palette,
  gestion: Instagram,
  web: LayoutGrid,
};

export function ServiciosShowcase({
  selectedNiche,
  onSelectNiche,
  onOpenCatalog,
}: ServiciosShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'solucion' | 'problema'>('solucion');
  const [activePostIdx, setActivePostIdx] = useState<number>(0);

  const activeNiche = NICHES.find((n) => n.id === selectedNiche) ?? NICHES[0];
  const selectedPost =
    activeNiche.posts[activePostIdx] ?? activeNiche.posts[0];

  useEffect(() => {
    setActivePostIdx(0);
  }, [selectedNiche]);

  return (
    <section id="servicios" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* White Stadium Framed Heading matching Pitch Slides */}
        <div className="flex flex-col items-center text-center space-y-5">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#9DF3E2]">
            02 · Problema y Solución
          </p>

          <div className="inline-block px-6 py-3 sm:px-10 sm:py-4 rounded-full clic-stadium-heading max-w-3xl">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              {activeTab === 'solucion'
                ? 'Todo lo que tu negocio necesita para verse profesional'
                : 'Venden mucho por redes, pero se ven improvisados'}
            </h2>
          </div>

          {/* Interactive Problem vs Solution Switch */}
          <div
            role="tablist"
            aria-label="Cambiar entre solución y problema"
            className="inline-flex items-center p-1.5 rounded-2xl bg-[#27105E]/80 border-2 border-white/40"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'solucion'}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('solucion');
              }}
              className={`clic-btn-neo px-5 py-2.5 rounded-xl text-sm font-display font-bold whitespace-nowrap shrink-0 ${
                activeTab === 'solucion'
                  ? 'bg-[#9DF3E2] text-[#0E1238] border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              Nuestra Solución
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'problema'}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab('problema');
              }}
              className={`clic-btn-neo px-5 py-2.5 rounded-xl text-sm font-display font-bold whitespace-nowrap shrink-0 ${
                activeTab === 'problema'
                  ? 'bg-[#EB9DFF] text-[#0E1238] border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              El Problema actual
            </button>
          </div>
        </div>

        {/* 3 Neo-Pop Cards WITH REAL IMAGES: Solution or Problem */}
        {activeTab === 'solucion' ? (
          <div className="grid md:grid-cols-3 gap-6">
            {SOLUTIONS.map((item, idx) => {
              const Icon = SOLUTION_ICONS[item.id] ?? Palette;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-[1.75rem] overflow-hidden text-[#0E1238] clic-card-frame clic-card-frame-hover flex flex-col justify-between"
                  style={{ backgroundColor: item.surface }}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#0E1238]">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackLabel={item.title}
                        fallbackBg={item.surface}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-9 h-9 rounded-xl bg-white border-2 border-[#0E1238] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#0E1238]" />
                        </span>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0E1238]/75">
                          {item.highlight}
                        </p>
                      </div>
                      <h3 className="font-display font-extrabold text-2xl text-[#0E1238]">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#0E1238]/85 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.id === 'web' && (
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onOpenCatalog(activeNiche);
                        }}
                        className="clic-btn-neo inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-sm font-display font-extrabold text-[#0E1238] border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] w-fit"
                      >
                        <span>Probar ejemplo interactivo</span>
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {PROBLEMS.map((problem, idx) => (
              <motion.article
                key={problem.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="rounded-[1.75rem] overflow-hidden bg-[#EB9DFF] text-[#0E1238] clic-card-frame flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#0E1238]">
                  <ResilientImage
                    src={problem.image}
                    alt={problem.title}
                    className="w-full h-full object-cover grayscale-[25%]"
                    fallbackLabel={problem.title}
                  />
                </div>
                <div className="p-6">
                  <span className="font-display font-extrabold text-3xl text-[#0E1238] tabular-nums">
                    {problem.number}
                  </span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0E1238] mt-1">
                    {problem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0E1238]/85 mt-2 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Interactive Client Target & Vitrina Explorer */}
        <div
          id="vitrina"
          className="rounded-[2rem] bg-white text-[#0E1238] p-6 sm:p-8 clic-card-frame space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b-2 border-[#0E1238]/10 pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                03 · ¿A quién ayudamos? · Vitrina por rubro
              </p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0E1238] mt-1">
                Negocios que venden por Instagram y WhatsApp
              </h3>
              <p className="text-sm text-[#0E1238]/75 mt-1">
                Elige un rubro y toca cualquiera de los 3 diseños con fotografía real para ver su texto.
              </p>
            </div>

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
                    className={`clic-btn-neo px-4 py-2.5 rounded-xl text-sm font-display font-bold border-2 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FF78C4] text-[#0E1238] border-[#0E1238] shadow-[0_3px_0_#0E1238]'
                        : 'bg-[#FAF7FF] text-[#0E1238] border-[#0E1238]/25 hover:border-[#0E1238]'
                    }`}
                  >
                    {niche.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Brand Summary with Real Niche Product Photography */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FFE5D0] border-2 border-[#0E1238] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border-2 border-[#0E1238]">
                  <ResilientImage
                    src={activeNiche.image}
                    alt={activeNiche.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={activeNiche.brandName}
                  />
                </div>
                <p className="text-xs font-bold text-[#0E1238]/70">
                  Ejemplo de cliente · {activeNiche.label}
                </p>
                <h4 className="font-display font-extrabold text-2xl text-[#0E1238]">
                  {activeNiche.brandName}
                </h4>
                <p className="text-sm font-medium text-[#0E1238]/90 leading-relaxed">
                  {activeNiche.headline}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-[#0E1238]/70">
                    Colores:
                  </span>
                  {activeNiche.palette.map((hex) => (
                    <span
                      key={hex}
                      className="w-5 h-5 rounded-full border-2 border-[#0E1238]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenCatalog(activeNiche);
                }}
                className="clic-btn-neo inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#0E1238] text-white font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#FF78C4] hover:bg-[#1e2561] whitespace-nowrap"
              >
                <MessageSquareText className="w-4 h-4 text-[#9DF3E2]" />
                <span>Ver su página web catálogo ($50)</span>
              </button>
            </div>

            {/* 3 Interactive Sample Posts WITH REAL IMAGES + Selected Caption Preview */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="grid sm:grid-cols-3 gap-4">
                {activeNiche.posts.map((post, i) => {
                  const isPostActive = i === activePostIdx;
                  return (
                    <button
                      key={post.title}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActivePostIdx(i);
                      }}
                      aria-pressed={isPostActive}
                      className={`clic-btn-neo text-left rounded-2xl border-2 border-[#0E1238] overflow-hidden flex flex-col justify-between ${
                        isPostActive
                          ? 'shadow-[0_5px_0_#0E1238] ring-2 ring-[#6D28D9]'
                          : 'opacity-90 hover:opacity-100 shadow-[0_2px_0_#0E1238]'
                      }`}
                      style={{ backgroundColor: post.bg, color: post.ink }}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#0E1238]">
                        <ResilientImage
                          src={post.image}
                          alt={`${post.title} — ${activeNiche.brandName}`}
                          className="w-full h-full object-cover"
                          fallbackLabel={post.title}
                          fallbackBg={post.bg}
                        />
                        <span
                          className="absolute top-2 left-2 text-[10px] font-display font-bold uppercase tracking-wide text-[#0E1238] px-2 py-0.5 rounded-md border border-[#0E1238]"
                          style={{ backgroundColor: post.bg }}
                        >
                          {post.badge}
                        </span>
                      </div>

                      <div className="p-3.5 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display font-extrabold text-base leading-snug">
                            {post.title}
                          </p>
                          <span className="text-xs font-display font-bold tabular-nums opacity-65">
                            0{i + 1}
                          </span>
                        </div>
                        <p className="text-xs font-medium opacity-80 mt-0.5">
                          {post.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#FAF7FF] border-2 border-[#0E1238] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-display font-bold text-[#6D28D9]">
                    Copy de publicación #{activePostIdx + 1} · {selectedPost.title}
                  </p>
                  <p className="text-sm font-medium text-[#0E1238] mt-0.5">
                    "{selectedPost.caption}"
                  </p>
                </div>
                <span className="text-xs font-display font-extrabold bg-[#9DF3E2] text-[#0E1238] border border-[#0E1238] px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
                  CTA: {selectedPost.cta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
