import React from 'react';
import { Gift, Printer, CheckCircle2, Download, Sparkles, LayoutTemplate } from 'lucide-react';

interface BonusSectionProps {
  onScrollToCheckout: () => void;
}

export const BonusSection: React.FC<BonusSectionProps> = ({ onScrollToCheckout }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#FBF9F4] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Gift className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Bonus Spesial 🎁</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Selain Ebook Digital, Anda Juga Mendapatkan:
          </h2>
        </div>

        {/* Big Highlighted Bonus Card */}
        <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 border-2 border-[#D8CDAF] shadow-md relative overflow-hidden">
          
          {/* Top Corner Ribbon */}
          <div className="absolute top-0 right-0 bg-[#264634] text-[#E7E2D6] text-xs font-black px-4 py-1.5 rounded-bl-2xl shadow-xs flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
            <span>GRATIS TERMASUK DALAM PAKET</span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 pt-2">
            
            {/* Visual Icon / Mockup Frame */}
            <div className="w-32 h-44 sm:w-40 sm:h-52 bg-[#F3ECE0] rounded-2xl border-2 border-[#D5CAAF] flex flex-col items-center justify-center p-4 text-center shrink-0 shadow-inner relative group">
              <div className="w-14 h-14 rounded-2xl bg-[#264634] text-[#F9F7F1] flex items-center justify-center mb-3 shadow-md">
                <Printer className="w-7 h-7 text-[#D97706]" />
              </div>
              <span className="font-heading font-black text-xs text-[#264634] uppercase tracking-wide">
                E-PDF SIAP CETAK
              </span>
              <span className="text-[10px] text-[#7A6F5A] mt-1">
                Format A4 High-Res
              </span>
            </div>

            {/* Bonus Details */}
            <div className="space-y-4 text-center md:text-left flex-1">
              <div>
                <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider">
                  Ekstra Spesial
                </span>
                <h3 className="font-heading font-black text-xl sm:text-2xl md:text-3xl text-[#1E3B29] mt-0.5">
                  BONUS E-PDF SIAP CETAK
                </h3>
              </div>

              <p className="text-base text-[#4A443A] leading-relaxed">
                Bisa langsung dicetak dan digunakan sebagai panduan obrolan harian bersama anak di rumah.
              </p>

              {/* Usage Ideas */}
              <div className="bg-[#FAF7EE] p-4 rounded-2xl border border-[#E5DAC0] space-y-2 text-xs sm:text-sm text-[#2C2B29]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>Tempel di meja belajar anak</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>Letakkan di ruang keluarga untuk obrolan santai</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>Jadikan panduan aktivitas hangat sebelum tidur</span>
                </div>
              </div>

            </div>

          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-[#F0E8D7] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#6E6451] text-center sm:text-left">
              Dapat langsung diunduh otomatis setelah pemesanan.
            </p>
            <button
              onClick={onScrollToCheckout}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#264634] hover:bg-[#1B3426] text-white font-heading font-bold text-xs sm:text-sm shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#D97706]" />
              <span>Dapatkan Ebook + Bonus Sekarang &rarr;</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
