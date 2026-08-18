import React from 'react';
import { TESTIMONIALS_DATA } from '../data/ebookData';
import { Star, Heart, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimoni" className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DEC9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-bold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#264634] text-[#264634]" />
            <span>Kisah Hangat Dari Rumah Mereka</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Apa Kata Para Ayah & Bunda yang Sudah Mempraktekkannya?
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#615B50]">
            Obrolan kecil sebelum tidur yang mengubah suasana rumah menjadi lebih hangat, lembut, dan penuh syukur.
          </p>
        </div>

        {/* Testimonials 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#E3D9C3] shadow-xs flex flex-col justify-between relative hover:border-[#264634]/40 transition-all"
            >
              <div>
                {/* Rating & Child age tag */}
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-1 text-[#D97706]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D97706]" />
                    ))}
                    <span className="text-xs font-bold text-[#2C2B29] ml-1">5.0</span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-[#F4EFE3] text-[#6B5E43] text-[11px] font-semibold border border-[#E2D5BC]">
                    {t.childAge}
                  </span>
                </div>

                {/* Quote highlight */}
                <div className="mb-4 bg-[#FBF9F4] p-3.5 rounded-xl border-l-3 border-[#264634]">
                  <p className="font-serif-quote italic text-sm font-semibold text-[#1E3B29] leading-snug">
                    “{t.quote}”
                  </p>
                </div>

                {/* Full story */}
                <p className="text-xs sm:text-sm text-[#4E483E] leading-relaxed">
                  {t.story}
                </p>
              </div>

              {/* User Info */}
              <div className="mt-6 pt-4 border-t border-[#F0E8D7] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#D5C9AE]"
                  />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#1E3B29]">
                      {t.name}
                    </h4>
                    <p className="text-[11px] text-[#7A7160]">
                      {t.role} • {t.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-[#15803D] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Pembeli Terverifikasi</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Social Proof Counter */}
        <div className="mt-12 text-center bg-[#FFFDF9] py-5 px-6 rounded-2xl border border-[#E3D9C3] max-w-2xl mx-auto flex items-center justify-around flex-wrap gap-4">
          <div>
            <div className="font-heading font-black text-2xl text-[#264634]">1.480+</div>
            <div className="text-[11px] text-[#6B5E43] font-medium">Pembaca Terdaftar</div>
          </div>
          <div className="h-8 w-px bg-[#E2D6BD] hidden sm:block" />
          <div>
            <div className="font-heading font-black text-2xl text-[#264634]">33+</div>
            <div className="text-[11px] text-[#6B5E43] font-medium">Panduan Obrolan Inti</div>
          </div>
          <div className="h-8 w-px bg-[#E2D6BD] hidden sm:block" />
          <div>
            <div className="font-heading font-black text-2xl text-[#D97706]">4.9 / 5.0</div>
            <div className="text-[11px] text-[#6B5E43] font-medium">Kepuasan Orang Tua</div>
          </div>
        </div>

      </div>
    </section>
  );
};
