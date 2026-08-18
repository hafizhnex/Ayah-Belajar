import React from 'react';
import { BONUSES_DATA } from '../data/ebookData';
import { Gift, Sparkles, CheckCircle, BookOpenCheck, Clock, Download } from 'lucide-react';

interface BonusSectionProps {
  onScrollToCheckout: () => void;
}

export const BonusSection: React.FC<BonusSectionProps> = ({ onScrollToCheckout }) => {
  const totalBonusValue = BONUSES_DATA.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <section className="py-16 sm:py-24 bg-[#FBF9F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold uppercase tracking-wider mb-3">
            <Gift className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Bonus Eksklusif Peluncuran</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Dapatkan 3 Bonus Spesial Senilai <span className="text-[#D97706] line-through">Rp {totalBonusValue.toLocaleString('id-ID')}</span> GRATIS!
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#615B50]">
            Kami ingin memastikan Anda memiliki perlengkapan terlengkap untuk membangun kebiasaan obrolan hangat dan menanamkan akhlak mulia setiap hari.
          </p>
        </div>

        {/* 3 Bonus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {BONUSES_DATA.map((bonus, idx) => (
            <div
              key={bonus.id}
              className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-7 border-2 border-[#D8CDAF] shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden"
            >
              {/* Badge top corner */}
              <div className="absolute top-0 right-0 bg-[#264634] text-[#E7E2D6] text-[11px] font-extrabold px-3.5 py-1 rounded-bl-xl shadow-xs">
                {bonus.badge}
              </div>

              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#F4EFE3] border border-[#DDD3BC] flex items-center justify-center mb-5 text-[#264634] shadow-xs">
                  {idx === 0 ? (
                    <BookOpenCheck className="w-7 h-7 text-[#264634]" />
                  ) : idx === 1 ? (
                    <Sparkles className="w-7 h-7 text-[#D97706]" />
                  ) : (
                    <Clock className="w-7 h-7 text-[#8A5D3B]" />
                  )}
                </div>

                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs text-[#8A8272] line-through font-semibold">
                    Nilai: Rp {bonus.value.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#15803D] bg-[#DCFCE7] px-2 py-0.5 rounded-full">
                    GRATIS
                  </span>
                </div>

                <h3 className="font-heading font-black text-lg text-[#1E3B29] leading-snug mb-2">
                  {bonus.title}
                </h3>

                <p className="text-xs font-semibold text-[#8A5D3B] mb-3">
                  {bonus.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed">
                  {bonus.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0E8D7] flex items-center gap-2 text-xs font-bold text-[#264634]">
                <CheckCircle className="w-4 h-4 text-[#15803D] shrink-0" />
                <span>Format PDF High Quality Siap Cetak</span>
              </div>
            </div>
          ))}
        </div>

        {/* Value Callout Banner */}
        <div className="mt-12 bg-[#264634] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-[#3A634D]">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Total Nilai eBook + Semua Bonus: Rp 282.000
            </div>
            <h4 className="font-heading font-black text-xl sm:text-2xl text-[#F9F7F1]">
              Ambil Semuanya Hari Ini Hanya Seharga Rp 49.000!
            </h4>
            <p className="text-xs text-[#C5D8CC]">
              Akses instan selamanya untuk kebaikan dan kedekatan keluarga Anda.
            </p>
          </div>

          <button
            onClick={onScrollToCheckout}
            className="px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-heading font-extrabold text-sm sm:text-base shadow-lg transition-transform active:scale-95 shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Klaim eBook + 3 Bonus &rarr;</span>
          </button>
        </div>

      </div>
    </section>
  );
};
