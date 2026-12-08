import { useEffect, useState } from 'react';
import { Check, MessageCircle, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  buildWhatsAppUrl,
  NicheExample,
} from '../data/clicSocialData';
import { soundEngine } from '../utils/soundEngine';

interface CatalogPreviewModalProps {
  niche: NicheExample | null;
  onClose: () => void;
  onRequestWeb: (nicheName: string) => void;
}

export function CatalogPreviewModal({
  niche,
  onClose,
  onRequestWeb,
}: CatalogPreviewModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!niche) {
      return;
    }
    setSelectedIds([niche.catalogItems[0].id]);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [niche, onClose]);

  if (!niche) {
    return null;
  }

  const toggleItem = (id: string) => {
    soundEngine.playClick();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const chosenItems = niche.catalogItems.filter((item) =>
    selectedIds.includes(item.id),
  );
  const total = chosenItems.reduce((sum, item) => sum + item.price, 0);

  const catalogWaMessage = `¡Holaa! ✨ Estuve probando el catálogo web de ejemplo (${niche.label}) en Clic Social y me encantó 💜 Quiero pedir mi muestra gratis de página web o cotizar la mía de $50. ¡Gracias!`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1238]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-[#0E1238] rounded-[2rem] border-2 border-[#0E1238] shadow-[0_10px_0_#0E1238] p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#0E1238]/10">
          <div className="flex items-center gap-4">
            <img
              src={niche.image}
              alt={niche.imageAlt}
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#0E1238] shrink-0"
            />
            <div>
              <p className="text-xs font-bold text-[#6D28D9]">
                Ejemplo real · Página web de $50 (pago único)
              </p>
              <h3
                id="catalog-modal-title"
                className="font-display font-extrabold text-xl sm:text-2xl text-[#0E1238] mt-0.5"
              >
                {niche.catalogTitle}
              </h3>
              <p className="text-sm text-[#0E1238]/75 mt-1">{niche.catalogSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="clic-btn-neo w-10 h-10 rounded-xl border-2 border-[#0E1238] bg-[#FFE5D0] flex items-center justify-center hover:bg-[#FF78C4] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Simulated Mini Web Storefront WITH REAL PRODUCT PHOTOS ON EVERY CARD */}
        <div className="mt-5 grid sm:grid-cols-3 gap-4">
          {niche.catalogItems.map((item) => {
            const isAdded = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-2xl border-2 border-[#0E1238] overflow-hidden flex flex-col justify-between"
                style={{ backgroundColor: item.accentBg }}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#0E1238]">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.name}
                      fallbackBg={item.accentBg}
                    />
                    <span className="absolute top-2 left-2 text-[10px] font-display font-bold uppercase tracking-wide bg-white text-[#0E1238] px-2 py-0.5 rounded-md border border-[#0E1238]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-display font-extrabold text-base text-[#0E1238]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#0E1238]/85 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#0E1238]/20 flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-lg tabular-nums">
                    ${item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`clic-btn-neo inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-display font-bold border-2 border-[#0E1238] whitespace-nowrap shrink-0 ${
                      isAdded
                        ? 'bg-[#0E1238] text-white'
                        : 'bg-white text-[#0E1238] hover:bg-[#FAF7FF]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Elegido</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Agregar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Simulated WhatsApp Order Bar */}
        <div className="mt-5 rounded-2xl bg-[#F3EDFF] border-2 border-[#0E1238] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#9DF3E2] border-2 border-[#0E1238] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-[#0E1238]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#6D28D9]">
                Simulación de pedido del cliente ({chosenItems.length}{' '}
                {chosenItems.length === 1 ? 'producto' : 'productos'})
              </p>
              <p className="font-display font-extrabold text-lg tabular-nums text-[#0E1238]">
                Total estimado: ${total}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {chosenItems.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="clic-btn-neo inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-[#0E1238]/25 text-[#0E1238]/70 hover:text-[#0E1238] hover:border-[#0E1238]"
                aria-label="Vaciar selección"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <a
              href={buildWhatsAppUrl(catalogWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="clic-btn-neo inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9DF3E2] text-[#0E1238] font-display font-extrabold text-xs sm:text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Pedir por WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRequestWeb(niche.label);
                onClose();
              }}
              className="clic-btn-neo inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF78C4] text-[#0E1238] font-display font-extrabold text-xs sm:text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] hover:bg-[#ff8fd0] whitespace-nowrap shrink-0"
            >
              <span>Simular con mi marca</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
