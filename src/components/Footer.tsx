import { MessageCircle } from 'lucide-react';
import { ClicSocialLogo } from './ClicSocialLogo';
import { buildWhatsAppUrl } from '../data/clicSocialData';

export function Footer() {
  const defaultWaLink = buildWhatsAppUrl(
    '¡Holaa Geovanna! ✨ Qué gusto saludarte, vi la página de Clic Social y quisiera pedir mi muestra gratis 💜',
  );

  return (
    <footer className="border-t border-white/20 bg-[#230E54]/60 py-10 px-4 sm:px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ClicSocialLogo variant="compact" />
          <div>
            <p className="font-display font-extrabold text-lg text-white">
              Del clic al cliente
            </p>
            <p className="text-xs sm:text-sm text-white/80">
              Todo en uno · Precios accesibles · Trato cercano
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href={defaultWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="clic-btn-neo inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#9DF3E2] text-[#0E1238] font-display font-extrabold text-xs sm:text-sm border-2 border-[#0E1238] shadow-[0_3px_0_#0E1238] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Pedir por WhatsApp</span>
          </a>

          <div className="text-xs sm:text-sm text-white/80 space-y-0.5 md:text-right">
            <p className="font-medium text-white">
              Geovanna Loor Aviles · Negocios Internacionales · ECOTEC
            </p>
            <p>Guayaquil, Ecuador</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
