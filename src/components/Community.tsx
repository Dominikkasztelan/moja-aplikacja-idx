import React from "react";
import { MessageCircle, Facebook, ArrowRight, LucideIcon } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

// --- 1. Definicja Komponentu Pojedynczej Karty ---
interface SocialCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  colorBg: string; // Używane tylko w trybie ciemnym
  colorShadow: string; // Używane tylko w trybie ciemnym
}

function SocialCard({
  title,
  description,
  href,
  icon: Icon,
  colorBg,
  colorShadow,
}: SocialCardProps) {
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex w-full max-w-xl items-center gap-4 overflow-hidden rounded-xl p-4 transition-all duration-300 ease-out hover:-translate-y-1 ${
        isDarkMode
          ? `${colorBg} ${colorShadow}`
          : 'bg-card border hover:shadow-lg'
      }`}
    >
      {/* Kontener ikony */}
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
          isDarkMode ? 'bg-white/20' : 'bg-primary/10'
        } backdrop-blur-sm`}
      >
        <Icon
          className={`h-6 w-6 ${
            isDarkMode ? 'text-white' : 'text-primary'
          }`}
        />
      </div>

      {/* Teksty */}
      <div className="flex-1 text-left">
        <h4
          className={`text-lg font-bold leading-tight ${
            isDarkMode ? 'text-white' : 'text-card-foreground'
          }`}
        >
          {title}
        </h4>
        <p
          className={`text-sm ${
            isDarkMode ? 'text-white/80' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      </div>

      {/* Ikona strzałki */}
      <ArrowRight
        className={`mr-2 h-6 w-6 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
          isDarkMode ? 'text-white' : 'text-card-foreground'
        }`}
      />
    </a>
  );
}

// --- 2. Główna Sekcja do wklejenia na stronę ---
const Community: React.FC = () => {
  return (
    <div className="w-full p-6">
      <div className="mb-6 text-left">
        <h2 className="text-2xl font-bold text-foreground">Dołącz do nas</h2>
        <p className="text-muted-foreground">Znajdź nas w social mediach</p>
      </div>

      {/* Kontener na karty - ułożone jedna pod drugą z odstępem */}
      <div className="flex flex-col gap-4">
        {/* Karta Discord */}
        <SocialCard
          title="Serwer Discord"
          description="Rozmawiaj na żywo i ucz się z innymi"
          href="https://discord.gg/" // <-- Tu wpisz swój link
          icon={MessageCircle}
          colorBg="bg-[#5865F2]"
          colorShadow="hover:shadow-[#5865F2]/50"
        />

        {/* Karta Facebook */}
        <SocialCard
          title="Grupa Facebook"
          description="Dziel się materiałami i pytaj"
          href="https://facebook.com/" // <-- Tu wpisz swój link
          icon={Facebook}
          colorBg="bg-[#1877F2]"
          colorShadow="hover:shadow-[#1877F2]/50"
        />
      </div>
    </div>
  );
};
export default Community;
