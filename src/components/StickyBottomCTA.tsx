import React, { useState, useEffect } from 'react';
import { Download, Sparkles, Heart } from 'lucide-react';

interface StickyBottomCTAProps {
  onScrollToCheckout: () => void;
  onOpenSample: () => void;
}

export const StickyBottomCTA: React.FC<StickyBottomCTAProps> = ({
  onScrollToCheckout,
  onOpenSample,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA when scrolled past 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#D8CDAF] p-3 sm:py-3.5 shadow-2xl transition-all animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left info summary */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#264634] text-white flex items-center justify-center font-black text-sm">
            80+
          </div>
          <div>
            <div className="font-heading font-extrabold text-sm text-[#1E3B29] leading-tight">
              Obrolan Ayah dan Anak
            </div>
            <div className="text-xs text-[#6B5E43] flex items-center gap-1.5">
              <span className="line-through text-[#8F8778]">Rp 149.000</span>
              <span className="font-bold text-[#1E3B29]">Rp 49.000 (Akses Instan)</span>
            </div>
          </div>
        </div>

        {/* Mobile Price */}
        <div className="sm:hidden">
          <div className="text-[10px] text-[#8F8778] line-through font-semibold">Rp 149.000</div>
          <div className="font-heading font-black text-base text-[#1E3B29] leading-none">
            Rp 49.000
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSample}
            className="hidden md:flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-[#264634] bg-[#E7EFE9] hover:bg-[#D9E6DC] transition-colors cursor-pointer border border-[#264634]/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Baca Cuplikan</span>
          </button>

          <button
            onClick={onScrollToCheckout}
            className="px-5 py-2.5 sm:py-2.5 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white text-xs sm:text-sm font-heading font-extrabold shadow-lg transition-transform active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#D97706]" />
            <span>Pesan Sekarang (Rp 49rb) &rarr;</span>
          </button>
        </div>

      </div>
    </div>
  );
};
