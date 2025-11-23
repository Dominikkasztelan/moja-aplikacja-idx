import React from "react";
import { FaDiscord, FaFacebook } from "react-icons/fa";
import Forum from "./Forum";
import { useTranslation } from "react-i18next";

// --- 1. Definicja Komponentu Pojedynczej Karty ---
interface SocialCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  darkColorBg: string; // Kolor tła TYLKO dla trybu ciemnego
  darkColorShadow: string; // Cień TYLKO dla trybu ciemnego
  className?: string; // Dodajemy className do propsów
}

function SocialCard({
  title,
  description,
  href,
  icon: Icon,
  darkColorBg,
  darkColorShadow,
  className = "",
}: SocialCardProps) {
  // Zmieniono układ na flex-col, aby wyśrodkować zawartość w pionie
  const commonLinkClasses =
    "group relative flex flex-col justify-center items-center w-full max-w-xl gap-4 overflow-hidden rounded-xl transition-all duration-300 ease-out hover:-translate-y-1";

  // Podwojono wysokość przez zmianę py-12 na py-24
  const heightClasses = "px-4 py-24";

  return (
    <div className={className}>
      {/* === WERSJA DLA TRYBU JASNEGO === */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${commonLinkClasses} ${heightClasses} bg-card border hover:shadow-lg dark:hidden text-center`}
      >
        {/* Ikona */}
        <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Icon className="h-24 w-24 text-primary" />
        </div>
        {/* Tekst */}
        <div className="text-center">
          <h4 className="text-lg font-bold leading-tight text-card-foreground">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </a>

      {/* === WERSJA DLA TRYBU CIEMNEGO === */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${commonLinkClasses} ${heightClasses} ${darkColorBg} ${darkColorShadow} hidden dark:flex text-center`}
      >
        {/* Ikona */}
        <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
          <Icon className="h-24 w-24 text-white" />
        </div>
        {/* Tekst */}
        <div className="text-center">
          <h4 className="text-lg font-bold leading-tight text-white">{title}</h4>
          <p className="text-sm text-white/80">{description}</p>
        </div>
      </a>
    </div>
  );
}

// --- 2. Główna Sekcja do wklejenia na stronę ---
const Community: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full p-6">
      <div className="mb-6 text-left">
        <h2 className="text-2xl font-bold text-foreground">{t('community.joinUs')}</h2>
        <p className="text-muted-foreground">{t('community.findUs')}</p>
      </div>

      {/* Kontener na karty */}
      <div className="flex flex-row gap-4">
        <SocialCard
          title={t('community.discord.title')}
          description={t('community.discord.description')}
          href="https://discord.gg/"
          icon={FaDiscord}
          darkColorBg="bg-[#5865F2]"
          darkColorShadow="hover:shadow-[#5865F2]/50"
          className="flex-1"
        />
        <SocialCard
          title={t('community.facebook.title')}
          description={t('community.facebook.description')}
          href="https://facebook.com/"
          icon={FaFacebook}
          darkColorBg="bg-[#1877F2]"
          darkColorShadow="hover:shadow-[#1877F2]/50"
          className="flex-1"
        />
      </div>
      
      {/* Dodajemy komponent Forum poniżej kart */}
      <Forum />

    </div>
  );
};

export default Community;