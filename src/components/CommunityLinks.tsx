import { Facebook, ArrowRight } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

export default function CommunityLinks() {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Dołącz do nas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="#"
          className="group bg-[#4F46E5] text-white rounded-lg p-6 flex items-center gap-6 transition-colors hover:bg-[#1D4ED8]"
        >
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Facebook className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Grupa Facebook</h3>
            <p className="text-white/80">Dziel się materiałami i pytaj</p>
          </div>
          <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
        <a
          href="#"
          className="group bg-[#4F46E5] text-white rounded-lg p-6 flex items-center gap-6 transition-colors hover:bg-[#1D4ED8]"
        >
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <FaDiscord className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Serwer Discord</h3>
            <p className="text-white/80">
              Rozmawiaj na żywo i ucz się z innymi
            </p>
          </div>
          <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </div>
  );
}