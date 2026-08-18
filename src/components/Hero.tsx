import React, { useState, useEffect } from 'react';
import { BookMockup } from './BookMockup';
import { Heart, Sparkles, ShieldCheck, Download, Star, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenSample: () => void;
  onScrollToCheckout: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSample, onScrollToCheckout }) => {
  // Countdown Timer Simulation for Launch Promo
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-6 sm:pt-12 pb-16 lg:pb-24 overflow-hidden bg-kraft-texture">
      {/* Soft Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E8E0CE]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[#E7EFE9] border border-[#264634]/20 py-1.5 px-4 rounded-full text-xs sm:text-sm font-semibold text-[#264634] shadow-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#264634] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#264634]"></span>
            </span>
            <span>eBook Panduan Parenting & Tauhid Keluarga Muslim #1</span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Emotional Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Super Title / Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E7EFE9] border border-[#264634]/20 text-[#264634] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <span>E-Book Digital & E-PDF Siap Cetak</span>
            </div>

            <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-[48px] text-[#1E3B29] leading-[1.15] tracking-tight uppercase">
              OBROLAN AYAH DAN ANAK
            </h1>

            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#8A5D3B] leading-snug">
              Suatu Hari Nanti, Anak Akan Berhenti Bercerita...
            </h2>

            {/* Emotional Narrative Flow */}
            <div className="space-y-2.5 text-base sm:text-lg text-[#554F45] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              <p>Hari ini mungkin mereka masih suka memanggil Ayah.</p>
              <p>Masih ingin duduk di samping Ayah.</p>
              <p>Masih ingin menceritakan hal-hal kecil yang terjadi sepanjang hari.</p>
              <p className="font-semibold text-[#1E3B29]">Tapi waktu berjalan sangat cepat.</p>
              <p>Tanpa terasa, mereka akan tumbuh.</p>
              <p>Dan bisa jadi, suatu hari nanti, mereka lebih sering bercerita kepada teman-temannya daripada kepada Ayahnya.</p>
            </div>

            {/* Reflection Callout */}
            <div className="relative bg-[#F4EFE3] border-l-4 border-[#264634] p-4 sm:p-5 rounded-r-2xl text-left max-w-xl mx-auto lg:mx-0 shadow-xs">
              <p className="text-xs uppercase tracking-wider font-bold text-[#8A5D3B] mb-1">
                Pertanyaannya...
              </p>
              <p className="font-heading font-black text-base sm:text-xl text-[#1E3B29] leading-snug">
                Sudahkah kita membangun kedekatan itu sejak sekarang?
              </p>
            </div>

            {/* Pricing Box & Urgency */}
            <div className="bg-[#FFFDF9] border-2 border-[#D5CAAF] rounded-2xl p-5 sm:p-6 shadow-sm max-w-xl mx-auto lg:mx-0">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#EBE3D0] pb-4">
                <div className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="text-xs text-[#8A8275] line-through font-semibold">
                      Rp 149.000
                    </span>
                    <span className="bg-[#FEF3C7] text-[#92400E] text-[11px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Hemat 67%
                    </span>
                  </div>
                  <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-0.5">
                    <span className="text-3xl sm:text-4xl font-black text-[#1E3B29] tracking-tight">
                      Rp 49.000
                    </span>
                    <span className="text-xs text-[#6B655B] font-medium">
                      / Akses Selamanya
                    </span>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="bg-[#F8F5EC] px-3.5 py-2 rounded-xl border border-[#E0D5BA] text-center">
                  <div className="text-[10px] font-bold text-[#8A5D3B] uppercase tracking-wider flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3 text-[#D97706]" />
                    <span>Promo Terbatas:</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 font-mono font-bold text-sm text-[#264634] mt-0.5">
                    <span className="bg-[#FFFDF9] px-1.5 py-0.5 rounded shadow-xs border border-[#E0D5BA]">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span>:</span>
                    <span className="bg-[#FFFDF9] px-1.5 py-0.5 rounded shadow-xs border border-[#E0D5BA]">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span>:</span>
                    <span className="bg-[#FFFDF9] px-1.5 py-0.5 rounded shadow-xs border border-[#E0D5BA]">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 space-y-2.5">
                <button
                  id="btn-hero-cta-main"
                  onClick={onScrollToCheckout}
                  className="w-full py-3.5 sm:py-4 px-6 rounded-xl bg-[#264634] hover:bg-[#1C3627] text-white font-heading font-extrabold text-base sm:text-lg shadow-lg hover:shadow-xl hover:shadow-[#264634]/20 transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-[0.99]"
                >
                  <Download className="w-5 h-5 text-[#D97706] group-hover:translate-y-0.5 transition-transform" />
                  <span>Dapatkan Ebook + Bonus Siap Cetak (Rp 49.000)</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="flex items-center justify-center gap-4 pt-1">
                  <button
                    onClick={onOpenSample}
                    className="text-xs sm:text-sm font-semibold text-[#264634] hover:text-[#182C20] underline underline-offset-4 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                    Lihat Contoh Halaman & Daftar Isi
                  </button>
                </div>
              </div>

              {/* Guarantees Row */}
              <div className="mt-4 pt-3 border-t border-[#F0E8D7] grid grid-cols-3 gap-2 text-center text-[11px] sm:text-xs text-[#5D574C]">
                <div className="flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#264634] shrink-0" />
                  <span>Langsung Download</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#264634] shrink-0" />
                  <span>Bonus Siap Cetak</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#264634] shrink-0" />
                  <span>Akses Selamanya</span>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FFFDF9] object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Ayah pembaca"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FFFDF9] object-cover"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
                  alt="Bunda pembaca"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FFFDF9] object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
                  alt="Ayah pembaca"
                />
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#264634] text-[10px] font-bold text-white ring-2 ring-[#FFFDF9]">
                  +1.4k
                </div>
              </div>
              <div className="text-left text-xs">
                <div className="flex items-center gap-0.5 text-[#D97706]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D97706]" />
                  ))}
                  <span className="font-bold text-[#2C2B29] ml-1">4.9 / 5.0</span>
                </div>
                <p className="text-[#696256] text-[11px]">
                  Telah dibaca & dipraktekkan 1.480+ keluarga Muslim
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Book & Devices Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <BookMockup />
          </div>

        </div>
      </div>
    </section>
  );
};
