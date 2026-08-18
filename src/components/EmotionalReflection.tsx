import React from 'react';
import { Heart, Sparkles, MessageCircleHeart, Users } from 'lucide-react';

interface EmotionalReflectionProps {
  onScrollToCheckout?: () => void;
}

export const EmotionalReflection: React.FC<EmotionalReflectionProps> = ({ onScrollToCheckout }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DFC9] relative overflow-hidden">
      
      {/* Background Decorative Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E5DBC1]/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Card */}
        <div className="bg-[#FFFDF9] rounded-3xl p-8 sm:p-12 border-2 border-[#D5CAAF] shadow-xl text-center space-y-8 relative">
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
            <span>Pesan Cinta untuk Ayah</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight leading-snug">
            Investasi yang Kecil, Kenangan yang Besar
          </h2>

          {/* Emotional Narrative Flow */}
          <div className="space-y-4 text-base sm:text-lg text-[#554F45] leading-relaxed max-w-2xl mx-auto">
            <p className="font-serif-quote italic text-lg sm:text-xl text-[#1E3B29] font-medium">
              Mungkin suatu hari nanti...
            </p>
            <p>
              Anak tidak akan ingat semua mainan yang pernah dibelikan.
            </p>
            <p className="text-[#1E3B29] font-semibold text-lg sm:text-xl">
              Tapi mereka bisa jadi akan mengingat percakapan-percakapan hangat bersama Ayah.
            </p>
          </div>

          {/* 3 Core Sentiments */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            
            <div className="bg-[#F8F4EA] p-5 rounded-2xl border border-[#E3D8BE] flex flex-col items-center justify-center shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#264634] text-white flex items-center justify-center mb-2 shadow-xs">
                <MessageCircleHeart className="w-5 h-5 text-[#F5EFEB]" />
              </div>
              <span className="font-heading font-black text-base text-[#1E3B29]">
                Merasa Didengar
              </span>
              <p className="text-xs text-[#736854] mt-1">
                Anak tahu suaranya berharga
              </p>
            </div>

            <div className="bg-[#F8F4EA] p-5 rounded-2xl border border-[#E3D8BE] flex flex-col items-center justify-center shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#D97706] text-white flex items-center justify-center mb-2 shadow-xs">
                <Heart className="w-5 h-5 fill-white text-white" />
              </div>
              <span className="font-heading font-black text-base text-[#1E3B29]">
                Merasa Dicintai
              </span>
              <p className="text-xs text-[#736854] mt-1">
                Cinta tulus tanpa syarat
              </p>
            </div>

            <div className="bg-[#F8F4EA] p-5 rounded-2xl border border-[#E3D8BE] flex flex-col items-center justify-center shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#15803D] text-white flex items-center justify-center mb-2 shadow-xs">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-black text-base text-[#1E3B29]">
                Merasa Dekat
              </span>
              <p className="text-xs text-[#736854] mt-1">
                Ikatan batin yang tak lekang waktu
              </p>
            </div>

          </div>

          {onScrollToCheckout && (
            <div className="pt-4 border-t border-[#EBE3D0]">
              <button
                onClick={onScrollToCheckout}
                className="px-6 py-3 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
              >
                Mulai Bangun Kedekatan Hari Ini &rarr;
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
