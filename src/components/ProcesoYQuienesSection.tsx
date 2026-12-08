import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GTM_STEPS } from '../data/clicSocialData';

export function ProcesoSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentStep = GTM_STEPS.find((s) => s.step === activeStep) ?? GTM_STEPS[0];

  return (
    <section id="proceso" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#9DF3E2]">
            05 · Go To Market
          </p>
          <div className="inline-block px-6 py-3 sm:px-10 sm:py-4 rounded-full clic-stadium-heading">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              Del primer contacto a la venta
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/90 max-w-xl">
            Haz clic en cada etapa para ver cómo acompañamos a un emprendedor paso a paso.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GTM_STEPS.map((item) => {
            const isSelected = item.step === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                aria-pressed={isSelected}
                className={`clic-btn-neo text-left rounded-[1.5rem] p-5 border-2 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#9DF3E2] text-[#0E1238] border-[#0E1238] shadow-[0_6px_0_#0E1238]'
                    : 'bg-[#7A5AF8]/90 text-white border-white/40 hover:bg-[#8F6BFF]'
                }`}
              >
                <div>
                  <span
                    className={`font-display font-extrabold text-3xl tabular-nums ${
                      isSelected ? 'text-[#0E1238]' : 'text-[#FBB6FE]'
                    }`}
                  >
                    {item.step}.
                  </span>
                  <h3
                    className={`font-display font-extrabold text-xl mt-2 ${
                      isSelected ? 'text-[#0E1238]' : 'text-[#5CE1E6]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      isSelected ? 'text-[#0E1238]/90 font-medium' : 'text-white/90'
                    }`}
                  >
                    {item.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Strip */}
        <div className="rounded-[1.75rem] bg-white text-[#0E1238] p-6 sm:p-7 clic-card-frame flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
              Etapa {currentStep.step} de 4 · {currentStep.metricLabel}
            </p>
            <h3 className="font-display font-extrabold text-2xl text-[#0E1238]">
              {currentStep.title}: {currentStep.deliverable}
            </h3>
            <p className="text-sm sm:text-base text-[#0E1238]/85 leading-relaxed">
              {currentStep.detail}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveStep((prev) => (prev < 4 ? prev + 1 : 1))
              }
              className="clic-btn-neo inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#FAF7FF] text-[#0E1238] font-display font-bold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] whitespace-nowrap"
            >
              <span>Siguiente paso</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#prueba-gratis"
              className="clic-btn-neo inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-[#FF78C4] text-[#0E1238] font-display font-extrabold text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] hover:bg-[#ff8fd0] whitespace-nowrap"
            >
              Pedir prueba gratis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
