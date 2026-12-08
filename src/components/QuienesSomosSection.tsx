import { useState } from 'react';
import { ResilientImage } from './ResilientImage';
import { ABOUT_TRIAD, HERO_STUDIO_IMAGE } from '../data/clicSocialData';

const TRIAD_EXTRAS: Record<string, string> = {
  Misión:
    'Por eso nuestros paquetes arrancan en $40 al mes, con diseños listos para publicar sin complicaciones técnicas.',
  Visión:
    'Queremos ser la primera recomendación de emprendedores en Guayaquil que buscan crecer con imagen profesional.',
  Valores:
    'Acompañamos con trato cercano, entregas puntuales cada semana y precios transparentes desde el día uno.',
};

export function QuienesSomosSection() {
  const [selectedTitle, setSelectedTitle] = useState<string>('Misión');

  return (
    <section id="quienes-somos" className="py-14 sm:py-18 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-9">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#9DF3E2]">
            01 · Quiénes Somos
          </p>
          <div className="inline-block px-6 py-3 sm:px-10 sm:py-4 rounded-full clic-stadium-heading">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              Una agencia para emprendedores que empiezan
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Studio Photography Card */}
          <div className="lg:col-span-5 rounded-[1.75rem] bg-white text-[#0E1238] clic-card-frame overflow-hidden flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#0E1238]">
              <ResilientImage
                src={HERO_STUDIO_IMAGE}
                alt="Creación de contenido visual y fotografía para emprendedores en Clic Social"
                className="w-full h-full object-cover"
                fallbackLabel="Estudio Clic Social"
              />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Proyecto ECOTEC · Guayaquil
              </p>
              <h3 className="font-display font-extrabold text-xl text-[#0E1238] mt-1">
                Cercanía real con tu marca
              </h3>
              <p className="text-sm text-[#0E1238]/80 mt-2 leading-relaxed">
                Convertimos fotos cotidianas de tu negocio en publicaciones y catálogos que inspiran confianza al instante.
              </p>
            </div>
          </div>

          {/* Interactive Misión / Visión / Valores Stack */}
          <div className="lg:col-span-7 grid sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {ABOUT_TRIAD.map((card) => {
              const isSelected = selectedTitle === card.title;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setSelectedTitle(card.title)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-[1.5rem] p-5 sm:p-6 text-[#0E1238] clic-card-frame clic-btn-neo flex flex-col justify-between ${
                    isSelected ? 'ring-4 ring-white/75' : 'opacity-95 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: card.surface }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0E1238]">
                        {card.title}
                      </h3>
                      <span className="text-xs font-display font-bold px-2.5 py-1 rounded-lg bg-white/85 border border-[#0E1238] whitespace-nowrap shrink-0">
                        {isSelected ? 'Activo' : 'Ver más'}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#0E1238]/90 mt-2 leading-relaxed">
                      {card.body}
                    </p>
                  </div>

                  {isSelected && (
                    <p className="mt-3 pt-3 border-t-2 border-[#0E1238]/15 text-xs sm:text-sm font-medium text-[#0E1238]/85">
                      {TRIAD_EXTRAS[card.title]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
