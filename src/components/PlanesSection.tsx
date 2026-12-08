import { useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ExternalLink,
  Globe,
  MessageCircle,
  Palette,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  HERO_STUDIO_IMAGE,
  NICHES,
  NicheExample,
  NicheId,
  PRICING_PLANS,
  PricingPlan,
} from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

interface PlanesSectionProps {
  selectedNiche: NicheId;
  selectedPlanId: PricingPlan['id'];
  includeWebAddon: boolean;
  flippedMap: Record<string, boolean>;
  onToggleFlip: (planId: PricingPlan['id']) => void;
  onToggleWebAddon: () => void;
  onChoosePlan: (planId: PricingPlan['id'], withWeb: boolean) => void;
  onOpenCatalog: (niche: NicheExample) => void;
}

const BASICO_HIGHLIGHTS = [
  { id: 'cat', label: 'Catálogo', note: 'Portada limpia con ícono y enlace directo a tus productos.' },
  { id: 'env', label: 'Envíos', note: 'Horarios y cobertura clara en Guayaquil y todo Ecuador.' },
  { id: 'res', label: 'Reseñas', note: 'Capturas ordenadas de clientes felices que generan confianza.' },
  { id: 'inf', label: 'Info', note: 'Métodos de pago, tallas o preguntas frecuentes en 1 clic.' },
];

const PLAN_ICONS: Record<PricingPlan['id'], typeof Palette> = {
  basico: Palette,
  plus: Sparkles,
  web_only: Globe,
};

export function PlanesSection({
  selectedNiche,
  selectedPlanId,
  includeWebAddon,
  flippedMap,
  onToggleFlip,
  onToggleWebAddon,
  onChoosePlan,
  onOpenCatalog,
}: PlanesSectionProps) {
  const [activeHighlight, setActiveHighlight] = useState('cat');
  const [dmReplyShown, setDmReplyShown] = useState(true);

  const activeNiche = NICHES.find((n) => n.id === selectedNiche) ?? NICHES[0];

  const toggleFlip = (planId: PricingPlan['id']) => {
    soundEngine.playClick();
    onToggleFlip(planId);
  };

  const renderPlanExampleBack = (plan: PricingPlan) => {
    if (plan.id === 'basico') {
      const currentHighlight =
        BASICO_HIGHLIGHTS.find((h) => h.id === activeHighlight) ??
        BASICO_HIGHLIGHTS[0];

      return (
        <div className="space-y-4">
          {/* Mini Feed Preview Strip */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-display font-bold text-[#0E1238]">
                Muestra visual · 12 diseños al mes
              </span>
              <span className="text-xs font-bold text-[#6D28D9]">
                {activeNiche.brandName}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {activeNiche.posts.map((post) => (
                <div
                  key={post.title}
                  className="relative aspect-square rounded-xl border-2 border-[#0E1238] overflow-hidden"
                >
                  <ResilientImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={post.title}
                    fallbackBg={post.bg}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1238]/85 via-transparent to-transparent p-2 flex items-end">
                    <p className="text-[10px] font-display font-bold leading-tight text-white">
                      {post.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Instagram Story Highlights Ring Row */}
          <div className="pt-4 border-t border-[#0E1238]/15 space-y-2.5">
            <p className="text-xs font-display font-bold text-[#0E1238]">
              Portadas de historias destacadas (toca una):
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {BASICO_HIGHLIGHTS.map((item) => {
                const active = item.id === activeHighlight;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playClick();
                      setActiveHighlight(item.id);
                    }}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-[11px] font-display font-extrabold border-2 border-[#0E1238] transition-transform ${
                        active
                          ? 'bg-[#FF78C4] text-[#0E1238] scale-105 shadow-[0_2px_0_#0E1238]'
                          : 'bg-[#FAF7FF] text-[#0E1238] group-hover:scale-105'
                      }`}
                    >
                      {item.label.slice(0, 3).toUpperCase()}
                    </span>
                    <span
                      className={`text-[11px] font-display ${
                        active ? 'font-extrabold text-[#6D28D9]' : 'font-medium text-[#0E1238]/75'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#0E1238]/85 bg-[#FAF7FF] px-3 py-2 rounded-xl border border-[#0E1238]/15 leading-snug">
              {currentHighlight.note}
            </p>
          </div>
        </div>
      );
    }

    if (plan.id === 'plus') {
      return (
        <div className="space-y-4">
          {/* Weekly calendar strip */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src={HERO_STUDIO_IMAGE}
                alt="Gestión semanal de redes"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover border-2 border-[#0E1238] shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-display font-extrabold text-[#0E1238]">
                  <CalendarDays className="w-3.5 h-3.5 text-[#6D28D9]" />
                  <span>Publicación semanal activa</span>
                </div>
                <p className="text-xs text-[#0E1238]/75">
                  Nos encargamos de publicar y mantener tu perfil vivo
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { day: 'Lunes', type: 'Reel / Tip', bg: '#FFE5D0' },
                { day: 'Miércoles', type: 'Carrusel', bg: '#EB9DFF' },
                { day: 'Viernes', type: 'Catálogo', bg: '#9DF3E2' },
              ].map((slot) => (
                <div
                  key={slot.day}
                  className="rounded-xl border border-[#0E1238] p-2"
                  style={{ backgroundColor: slot.bg }}
                >
                  <p className="text-[11px] font-display font-extrabold text-[#0E1238]">
                    {slot.day}
                  </p>
                  <p className="text-[11px] font-medium text-[#0E1238]/85">
                    {slot.type}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive DM Management Simulator */}
          <div className="pt-4 border-t border-[#0E1238]/15 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-display font-bold text-[#0E1238]">
                Atención de mensajes diarios
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playClick();
                  setDmReplyShown((prev) => !prev);
                }}
                className="text-xs font-display font-bold text-[#6D28D9] underline underline-offset-2"
              >
                {dmReplyShown ? 'Ocultar respuesta' : 'Simular respuesta'}
              </button>
            </div>

            <div className="rounded-2xl rounded-tl-sm bg-[#F3EDFF] px-3.5 py-2.5 text-xs text-[#0E1238] border border-[#0E1238]/20">
              <span className="font-bold">Cliente:</span> Hola, ¿hacen envíos hoy en Guayaquil?
            </div>

            {dmReplyShown && (
              <div className="rounded-2xl rounded-tr-sm bg-[#9DF3E2] px-3.5 py-2.5 text-xs text-[#0E1238] border border-[#0E1238] ml-3">
                <span className="font-bold">Clic Social responde:</span> ¡Hola! Sí, enviamos hoy mismo desde $3. Aquí tienes nuestro catálogo listo para pedir.
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-display font-bold text-[#6D28D9]">
              Vista previa · Catálogo ({activeNiche.label})
            </p>
            <span className="text-[11px] font-bold text-[#0E1238]/70">
              Adaptado a celular
            </span>
          </div>

          <div className="space-y-2.5">
            {activeNiche.catalogItems.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#0E1238] p-2.5"
                style={{ backgroundColor: item.accentBg }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-[#0E1238] shrink-0"
                  />
                  <div>
                    <p className="text-xs sm:text-sm font-display font-extrabold text-[#0E1238]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#0E1238]/75">{item.tag}</p>
                  </div>
                </div>
                <span className="font-display font-extrabold text-base tabular-nums text-[#0E1238] pr-1">
                  ${item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-[#0E1238]/15 space-y-2.5">
          <div className="rounded-xl bg-[#FAF7FF] border border-[#0E1238]/20 px-3 py-2 text-xs font-medium text-[#0E1238] flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#0D9488]" />
            <span>Incluye botón directo a tu WhatsApp e Instagram</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playClick();
              onOpenCatalog(activeNiche);
            }}
            className="clic-btn-neo w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF78C4] text-[#0E1238] font-display font-extrabold text-xs border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238]"
          >
            <span>Probar catálogo interactivo ($50)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="planes" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#9DF3E2]">
            04 · Planes y Precios
          </p>
          <div className="inline-block px-6 py-3 sm:px-10 sm:py-4 rounded-full clic-stadium-heading">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              Tres formas claras de impulsar tu marca
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl">
            Toca cualquier tarjeta para darle la vuelta y mirar un ejemplo real de cómo funciona cada plan.
          </p>
        </div>

        {/* Interactive Calculator Bar */}
        <div className="max-w-2xl mx-auto rounded-2xl bg-[#27105E]/85 border-2 border-white/40 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-display font-bold text-base text-white">
              ¿Quieres sumar tu Página Web catálogo (+$50 pago único)?
            </p>
            <p className="text-xs sm:text-sm text-white/80">
              Activa esta opción para calcular tu inversión inicial con Plan Básico o Plus.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleWebAddon();
            }}
            aria-pressed={includeWebAddon}
            className={`clic-btn-neo px-5 py-2.5 rounded-xl font-display font-bold text-sm border-2 whitespace-nowrap shrink-0 ${
              includeWebAddon
                ? 'bg-[#FFE5D0] text-[#0E1238] border-[#0E1238] shadow-[0_3px_0_#0E1238]'
                : 'bg-white/10 text-white border-white/60 hover:bg-white/20'
            }`}
          >
            {includeWebAddon ? 'Página web incluida (+$50)' : 'Sumar Página web (+$50)'}
          </button>
        </div>

        {/* 3 Polished Two-Zone Editorial 3D Flip Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isWebOnly = plan.id === 'web_only';
            const showAddonTotal = includeWebAddon && !isWebOnly;
            const totalFirstMonth = showAddonTotal ? plan.price + 50 : plan.price;
            const isActiveSelection = selectedPlanId === plan.id;
            const isFlipped = Boolean(flippedMap[plan.id]);
            const PlanIcon = PLAN_ICONS[plan.id];

            return (
              <div key={plan.id} className="flip-perspective">
                <div
                  className={`flip-card-inner grid ${isFlipped ? 'is-flipped' : ''}`}
                >
                  {/* FRONT FACE: Pastel Accent Header + Clean White Editorial Body */}
                  <article
                    onClick={() => toggleFlip(plan.id)}
                    className={`flip-face col-start-1 row-start-1 rounded-[2rem] overflow-hidden bg-white text-[#0E1238] clic-card-frame cursor-pointer flex flex-col justify-between ${
                      plan.recommended ? 'ring-4 ring-[#FF78C4]/80' : ''
                    } ${isFlipped ? 'pointer-events-none' : ''}`}
                  >
                    <div>
                      {/* Pastel Header Band */}
                      <div
                        className="p-6 pb-5 border-b-2 border-[#0E1238]"
                        style={{ backgroundColor: plan.surface }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-display font-bold uppercase tracking-wider text-[#0E1238]/80">
                            {plan.badge}
                          </span>
                          {plan.recommended ? (
                            <span className="inline-flex items-center gap-1 text-xs font-display font-extrabold text-[#0E1238] bg-white px-2.5 py-1 rounded-lg border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238]">
                              <Sparkles className="w-3.5 h-3.5 text-[#FF78C4]" />
                              <span>Recomendado</span>
                            </span>
                          ) : (
                            <span className="w-9 h-9 rounded-xl bg-white border-2 border-[#0E1238] flex items-center justify-center shadow-[0_2px_0_#0E1238]">
                              <PlanIcon className="w-4 h-4 text-[#0E1238]" />
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0E1238] mt-3">
                          {plan.name}
                        </h3>

                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="font-display font-extrabold text-4xl sm:text-5xl text-[#0E1238] tabular-nums">
                            ${plan.price}
                          </span>
                          <span className="text-sm font-bold text-[#0E1238]/80">
                            {plan.billing}
                          </span>
                        </div>

                        {showAddonTotal && (
                          <p className="mt-2.5 text-xs font-bold text-[#0E1238] bg-white/85 px-3 py-1.5 rounded-xl border border-[#0E1238]/35 tabular-nums">
                            Primer mes con web: ${totalFirstMonth} (luego ${plan.price}/mes)
                          </p>
                        )}
                      </div>

                      {/* Crisp White Body */}
                      <div className="p-6 pb-4">
                        <p className="text-sm text-[#0E1238]/80 leading-relaxed">
                          {plan.summary}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-[#0E1238]/12 pt-4">
                          {plan.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#0E1238]"
                            >
                              <span
                                className="w-5 h-5 rounded-full border border-[#0E1238] flex items-center justify-center shrink-0 mt-0.5"
                                style={{ backgroundColor: plan.surface }}
                              >
                                <Check className="w-3 h-3 text-[#0E1238]" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                          {showAddonTotal && (
                            <li className="flex items-start gap-2.5 text-sm font-bold text-[#6D28D9]">
                              <span className="w-5 h-5 rounded-full bg-[#FFE5D0] border border-[#0E1238] flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3 h-3 text-[#0E1238]" />
                              </span>
                              <span>+ Página web catálogo ($50 pago único)</span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 space-y-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFlip(plan.id);
                        }}
                        className="clic-btn-neo w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF7FF] text-[#0E1238] font-display font-bold text-xs border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] hover:bg-[#F3EDFF] whitespace-nowrap"
                      >
                        <RotateCw className="w-3.5 h-3.5 text-[#6D28D9]" />
                        <span>Girar tarjeta y ver ejemplo</span>
                      </button>

                      <a
                        href="#prueba-gratis"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick();
                          onChoosePlan(plan.id, showAddonTotal);
                        }}
                        className={`clic-btn-neo inline-flex items-center justify-center w-full px-5 py-3 rounded-xl font-display font-extrabold text-sm border-2 border-[#0E1238] whitespace-nowrap ${
                          isActiveSelection
                            ? 'bg-[#0E1238] text-white shadow-[0_3px_0_#FF78C4]'
                            : 'text-[#0E1238] shadow-[0_3px_0_#0E1238]'
                        }`}
                        style={
                          isActiveSelection
                            ? undefined
                            : { backgroundColor: plan.surface }
                        }
                      >
                        {isActiveSelection ? 'Plan seleccionado' : `Elegir ${plan.name}`}
                      </a>
                    </div>
                  </article>

                  {/* BACK FACE: Clean Pastel Header + Crisp White Showcase Body */}
                  <article
                    className={`flip-face flip-face-back col-start-1 row-start-1 rounded-[2rem] overflow-hidden bg-white text-[#0E1238] clic-card-frame flex flex-col justify-between ${
                      isFlipped ? '' : 'pointer-events-none'
                    }`}
                  >
                    <div>
                      <div
                        className="px-6 py-4 border-b-2 border-[#0E1238] flex items-center justify-between gap-2"
                        style={{ backgroundColor: plan.surface }}
                      >
                        <div>
                          <p className="text-[11px] font-display font-bold uppercase tracking-wider text-[#0E1238]/75">
                            Ejemplo real incluido
                          </p>
                          <h3 className="font-display font-extrabold text-xl text-[#0E1238]">
                            {plan.name} · ${plan.price}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFlip(plan.id)}
                          className="clic-btn-neo inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[#0E1238] font-display font-bold text-xs border-2 border-[#0E1238] shadow-[0_2px_0_#0E1238] shrink-0"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Volver</span>
                        </button>
                      </div>

                      <div className="p-5 sm:p-6">{renderPlanExampleBack(plan)}</div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#0E1238]/12 flex items-center gap-2.5">
                      <a
                        href="#prueba-gratis"
                        onClick={() => {
                          soundEngine.playClick();
                          onChoosePlan(plan.id, showAddonTotal);
                        }}
                        className="clic-btn-neo flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#0E1238] text-white font-display font-extrabold text-xs sm:text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#FF78C4] whitespace-nowrap"
                      >
                        Pedir muestra de {plan.name}
                      </a>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
