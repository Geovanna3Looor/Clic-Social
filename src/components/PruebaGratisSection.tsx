import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Heart,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  buildWhatsAppUrl,
  FREE_SAMPLE_OPTIONS,
  FreeSampleId,
  NICHES,
  NicheId,
  PRICING_PLANS,
  PricingPlan,
} from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

interface PruebaGratisSectionProps {
  selectedNiche: NicheId;
  selectedPlanId: PricingPlan['id'];
  includeWebAddon: boolean;
}

type BrandThemeId = 'morado' | 'menta' | 'rosa';

const BRAND_THEMES: { id: BrandThemeId; label: string; bg: string; badgeBg: string }[] = [
  { id: 'morado', label: 'Morado Pop', bg: '#EB9DFF', badgeBg: '#9DF3E2' },
  { id: 'menta', label: 'Menta Fresco', bg: '#9DF3E2', badgeBg: '#FFE5D0' },
  { id: 'rosa', label: 'Rosa Chic', bg: '#FFE5D0', badgeBg: '#FF78C4' },
];

const GENERATION_STEPS = [
  'Analizando el estilo de tu emprendimiento...',
  'Combinando paleta de colores y fotografía...',
  'Armando publicación de muestra lista para Instagram...',
];

export function PruebaGratisSection({
  selectedNiche,
  selectedPlanId,
  includeWebAddon,
}: PruebaGratisSectionProps) {
  const businessInputRef = useRef<HTMLInputElement | null>(null);
  const contactInputRef = useRef<HTMLInputElement | null>(null);

  const [businessName, setBusinessName] = useState('');
  const [contactHandle, setContactHandle] = useState('');
  const [sampleId, setSampleId] = useState<FreeSampleId>('diseno_ig');
  const [nicheId, setNicheId] = useState<NicheId>(selectedNiche);
  const [planId, setPlanId] = useState<PricingPlan['id']>(selectedPlanId);
  const [withWeb, setWithWeb] = useState(includeWebAddon);
  const [themeId, setThemeId] = useState<BrandThemeId>('morado');
  const [error, setError] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStepIdx, setSimStepIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setNicheId(selectedNiche);
  }, [selectedNiche]);

  useEffect(() => {
    setPlanId(selectedPlanId);
    if (selectedPlanId === 'web_only') {
      setSampleId('muestra_web');
    }
  }, [selectedPlanId]);

  useEffect(() => {
    setWithWeb(includeWebAddon);
  }, [includeWebAddon]);

  const activePlan =
    PRICING_PLANS.find((p) => p.id === planId) ?? PRICING_PLANS[0];
  const activeNiche = NICHES.find((n) => n.id === nicheId) ?? NICHES[0];
  const activeTheme =
    BRAND_THEMES.find((t) => t.id === themeId) ?? BRAND_THEMES[0];
  const activeSample =
    FREE_SAMPLE_OPTIONS.find((s) => s.id === sampleId) ?? FREE_SAMPLE_OPTIONS[0];

  const trimmedBrand = businessName.trim();
  const trimmedContact = contactHandle.trim();
  const isFormReady = trimmedBrand.length >= 2 && trimmedContact.length >= 3;

  const displayBrand = trimmedBrand || 'mi emprendimiento';
  const displayContact = trimmedContact || 'por confirmar';

  const generatedMessage = `¡Holaa! ✨ Qué alegría saludarte, estuve viendo Clic Social y quiero pedir mi muestra gratis: "${activeSample.label}" 💜 Mi emprendimiento se llama "${displayBrand}" (rubro: ${activeNiche.label}), mi Instagram/WhatsApp es ${displayContact} y me gustaría cotizar el ${activePlan.name} ($${activePlan.price}${planId === 'web_only' ? ' pago único' : '/mes'})${withWeb && planId !== 'web_only' ? ' + Página web catálogo ($50 pago único)' : ''}. ¡Muchas gracias!`;

  const whatsappUrl = buildWhatsAppUrl(generatedMessage);

  const validateFields = (): boolean => {
    if (trimmedBrand.length < 2) {
      setError('Escribe primero el nombre de tu emprendimiento para incluirlo en el mensaje.');
      businessInputRef.current?.focus();
      return false;
    }
    if (trimmedContact.length < 3) {
      setError('Ingresa tu Instagram o número de WhatsApp para personalizar tu solicitud.');
      contactInputRef.current?.focus();
      return false;
    }
    setError('');
    return true;
  };

  const runSimulation = () => {
    setError('');
    setSubmitted(false);
    setIsSimulating(true);
    setSimStepIdx(0);
    soundEngine.playClick();

    window.setTimeout(() => setSimStepIdx(1), 420);
    window.setTimeout(() => setSimStepIdx(2), 840);
    window.setTimeout(() => {
      setIsSimulating(false);
      setSubmitted(true);
      soundEngine.playSuccessChime();
    }, 1260);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validateFields()) {
      return;
    }
    runSimulation();
  };

  const handleQuickDemoSimulation = () => {
    if (!trimmedBrand) {
      setBusinessName('Dulce Encanto GYE');
    }
    if (!trimmedContact) {
      setContactHandle('@dulceencanto.ec');
    }
    runSimulation();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      soundEngine.playClick();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="prueba-gratis" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto rounded-[2.25rem] bg-white text-[#0E1238] p-6 sm:p-10 clic-card-frame">
        <div className="text-center max-w-2xl mx-auto space-y-2 pb-6 border-b-2 border-[#0E1238]/10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
            06 · Prueba Gratis · Simulador y contacto directo
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0E1238]">
            Pide tu diseño de muestra gratis
          </h2>
          <p className="text-sm sm:text-base text-[#0E1238]/75">
            Elige qué muestra gratis quieres, escribe los datos de tu negocio y envíame tu mensaje listo por WhatsApp.
          </p>
        </div>

        {isSimulating ? (
          <div className="my-8 rounded-[1.75rem] bg-[#F3EDFF] border-2 border-[#0E1238] p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FF78C4] border-2 border-[#0E1238] flex items-center justify-center shadow-[0_4px_0_#0E1238]">
              <Loader2 className="w-7 h-7 text-[#0E1238] animate-spin" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-display font-bold uppercase tracking-wider text-[#6D28D9]">
                Simulando {activeSample.label.toLowerCase()} para {displayBrand}
              </p>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0E1238]">
                {GENERATION_STEPS[simStepIdx]}
              </h3>
            </div>
            <div className="max-w-md mx-auto h-3 rounded-full bg-white border-2 border-[#0E1238] overflow-hidden">
              <div
                className="h-full bg-[#9DF3E2] transition-all duration-300"
                style={{ width: `${((simStepIdx + 1) / 3) * 100}%` }}
              />
            </div>
          </div>
        ) : !submitted ? (
          <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
            {/* Selector de qué muestra gratis quiere */}
            <div className="space-y-2">
              <span className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238]">
                1. ¿Qué muestra gratis quieres pedir?
              </span>
              <div className="grid sm:grid-cols-3 gap-3">
                {FREE_SAMPLE_OPTIONS.map((option) => {
                  const isSelected = option.id === sampleId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSampleId(option.id);
                      }}
                      aria-pressed={isSelected}
                      className={`clic-btn-neo text-left p-4 rounded-2xl border-2 border-[#0E1238] transition-all ${
                        isSelected
                          ? 'bg-[#9DF3E2] shadow-[0_4px_0_#0E1238]'
                          : 'bg-[#FAF7FF] hover:bg-[#F3EDFF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display font-extrabold text-sm text-[#0E1238]">
                          {option.label}
                        </p>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#0E1238] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#0E1238]/75 mt-1 leading-snug">
                        {option.shortNote}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="business-name"
                  className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238] mb-1.5"
                >
                  Nombre de tu emprendimiento
                </label>
                <input
                  ref={businessInputRef}
                  id="business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Ej. Luna Boutique GYE"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7FF] border-2 border-[#0E1238] text-sm font-medium text-[#0E1238] placeholder:text-[#0E1238]/45 focus:outline-none focus:ring-2 focus:ring-[#FF78C4]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-handle"
                  className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238] mb-1.5"
                >
                  Su Instagram o WhatsApp
                </label>
                <input
                  ref={contactInputRef}
                  id="contact-handle"
                  type="text"
                  value={contactHandle}
                  onChange={(e) => {
                    setContactHandle(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Ej. @lunaboutique o 099 123 4567"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7FF] border-2 border-[#0E1238] text-sm font-medium text-[#0E1238] placeholder:text-[#0E1238]/45 focus:outline-none focus:ring-2 focus:ring-[#FF78C4]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="niche-select"
                  className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238] mb-1.5"
                >
                  Rubro de tu negocio
                </label>
                <select
                  id="niche-select"
                  value={nicheId}
                  onChange={(e) => setNicheId(e.target.value as NicheId)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7FF] border-2 border-[#0E1238] text-sm font-medium text-[#0E1238] focus:outline-none focus:ring-2 focus:ring-[#FF78C4]"
                >
                  {NICHES.map((niche) => (
                    <option key={niche.id} value={niche.id}>
                      {niche.label} (ej. {niche.brandName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="plan-select"
                  className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238] mb-1.5"
                >
                  Plan de interés
                </label>
                <select
                  id="plan-select"
                  value={planId}
                  onChange={(e) =>
                    setPlanId(e.target.value as PricingPlan['id'])
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7FF] border-2 border-[#0E1238] text-sm font-medium text-[#0E1238] focus:outline-none focus:ring-2 focus:ring-[#FF78C4]"
                >
                  {PRICING_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — ${plan.price} {plan.billing}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-display font-bold uppercase tracking-wide text-[#0E1238] mb-1.5">
                  Estilo visual de muestra
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {BRAND_THEMES.map((theme) => {
                    const active = theme.id === themeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setThemeId(theme.id);
                        }}
                        className={`clic-btn-neo py-2.5 px-2 rounded-xl text-xs font-display font-bold border-2 border-[#0E1238] ${
                          active ? 'ring-2 ring-[#6D28D9]' : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: theme.bg }}
                      >
                        {theme.label.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {planId !== 'web_only' && (
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FFE5D0] border-2 border-[#0E1238] cursor-pointer">
                <input
                  type="checkbox"
                  checked={withWeb}
                  onChange={(e) => setWithWeb(e.target.checked)}
                  className="w-5 h-5 accent-[#0E1238]"
                />
                <span className="text-sm font-bold text-[#0E1238]">
                  Quiero agregar también mi Página web de presentación o catálogo (+$50 pago único)
                </span>
              </label>
            )}

            {/* Live Cheerful WhatsApp Message Preview */}
            <div className="rounded-2xl bg-[#FAF7FF] border-2 border-[#0E1238]/20 p-4 space-y-1.5">
              <p className="text-xs font-display font-bold text-[#6D28D9]">
                Vista previa de tu mensaje para WhatsApp:
              </p>
              <p className="text-xs sm:text-sm text-[#0E1238]/90 leading-relaxed">
                {generatedMessage}
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-bold text-rose-800 bg-rose-100 border-2 border-rose-700 px-4 py-2.5 rounded-xl"
              >
                Aviso: {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3">
              {isFormReady ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="clic-btn-neo w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#9DF3E2] text-[#0E1238] font-display font-extrabold text-base border-2 border-[#0E1238] shadow-[0_4px_0_#0E1238] hover:bg-[#b5f8ec]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Pedir por WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    validateFields();
                  }}
                  className="clic-btn-neo w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#9DF3E2] text-[#0E1238] font-display font-extrabold text-base border-2 border-[#0E1238] shadow-[0_4px_0_#0E1238] hover:bg-[#b5f8ec]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Pedir por WhatsApp</span>
                </button>
              )}

              <button
                type="submit"
                className="clic-btn-neo w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#FF78C4] text-[#0E1238] font-display font-extrabold text-sm sm:text-base border-2 border-[#0E1238] shadow-[0_4px_0_#0E1238] hover:bg-[#ff8fd0]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Simular muestra primero</span>
              </button>

              <button
                type="button"
                onClick={handleQuickDemoSimulation}
                className="clic-btn-neo w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-[#FAF7FF] text-[#0E1238] font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_4px_0_#0E1238]"
              >
                <span>Probar ejemplo rápido</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-7 grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Generated Live Instagram Post Simulation */}
            <div
              className="lg:col-span-5 rounded-2xl border-2 border-[#0E1238] p-4 flex flex-col justify-between shadow-[0_5px_0_#0E1238]"
              style={{ backgroundColor: activeTheme.bg }}
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={activeNiche.image}
                    alt={displayBrand}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border-2 border-[#0E1238]"
                  />
                  <div>
                    <p className="font-display font-extrabold text-xs text-[#0E1238]">
                      {displayBrand}
                    </p>
                    <p className="text-[11px] font-medium text-[#0E1238]/75">
                      {displayContact}
                    </p>
                  </div>
                </div>
                <span
                  className="text-[10px] font-display font-extrabold px-2 py-1 rounded-lg border border-[#0E1238]"
                  style={{ backgroundColor: activeTheme.badgeBg }}
                >
                  Simulación
                </span>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#0E1238]">
                <ResilientImage
                  src={activeNiche.image}
                  alt={`Muestra simulada para ${displayBrand}`}
                  className="w-full h-full object-cover"
                  fallbackLabel={displayBrand}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1238]/85 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                  <p className="font-display font-extrabold text-base leading-tight">
                    {displayBrand}
                  </p>
                  <p className="text-xs opacity-90">
                    {activeSample.label} · {activeNiche.label}
                  </p>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between text-xs font-bold text-[#0E1238]">
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4" />
                  <MessageCircle className="w-4 h-4" />
                  <Send className="w-4 h-4" />
                </div>
                <span>Diseño hecho en Canva</span>
              </div>
            </div>

            {/* Right: Ready-to-send Cheerful WhatsApp Card */}
            <div className="lg:col-span-7 rounded-2xl bg-[#9DF3E2] border-2 border-[#0E1238] p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0E1238]/75">
                      Muestra elegida: {activeSample.label}
                    </p>
                    <h3 className="font-display font-extrabold text-2xl text-[#0E1238] mt-1">
                      ¡Así luciría tu marca, {displayBrand}!
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white border-2 border-[#0E1238] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-[#0E1238]" />
                  </span>
                </div>

                <div className="bg-white rounded-xl border-2 border-[#0E1238] p-4 text-sm text-[#0E1238] leading-relaxed">
                  {generatedMessage}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="clic-btn-neo inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E1238] text-white font-display font-extrabold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#FF78C4] hover:bg-[#1e2561]"
                >
                  <MessageCircle className="w-4 h-4 text-[#9DF3E2]" />
                  <span>Pedir por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="clic-btn-neo inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white text-[#0E1238] font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] hover:bg-[#FAF7FF]"
                >
                  {copied ? <Check className="w-4 h-4 text-[#0D9488]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSubmitted(false);
                  }}
                  className="clic-btn-neo inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FFE5D0] text-[#0E1238] font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Cambiar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
