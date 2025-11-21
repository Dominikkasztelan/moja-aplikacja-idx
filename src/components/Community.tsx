import React from "react";
import { MessageCircle, Facebook, ArrowRight, LucideIcon } from "lucide-react";

// --- 1. Definicja Komponentu Pojedynczej Karty ---
interface SocialCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  colorBg: string;
  colorShadow: string;
}

function SocialCard({
  title,
  description,
  href,
  icon: Icon,
  colorBg,
  colorShadow,
}: SocialCardProps) {
  return (
    <a
      href={href}
      target="_blank" // Otwiera w nowej karcie
      rel="noopener noreferrer" // Bezpieczeństwo
      // Używamy zwykłego znacznika <a> zamiast <Link> z Next.js
      className={`group relative flex w-full max-w-xl items-center gap-4 overflow-hidden rounded-xl p-4 text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${colorBg} ${colorShadow}`}
    >
      {/* Kontener ikony (półprzezroczyste kółko) */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
        <Icon className="h-6 w-6" />
      </div>

      {/* Teksty */}
      <div className="flex-1 text-left"> {/* Dodano text-left dla pewności */}
        <h4 className="text-lg font-bold leading-tight">{title}</h4>
        <p className="text-sm text-white/80">{description}</p>
      </div>

      {/* Strzałka (pojawia się tylko po najechaniu na grupę) */}
      <ArrowRight className="mr-2 h-6 w-6 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </a>
  );
}

// --- 2. Główna Sekcja do wklejenia na stronę ---
const Community: React.FC = () => {
  return (
    <div className="w-full p-6">
      <div className="mb-6 text-left">
        <h2 className="text-2xl font-bold text-white">Dołącz do nas</h2>
        <p className="text-zinc-400">Znajdź nas w social mediach</p>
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
