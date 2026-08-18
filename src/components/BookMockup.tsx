import React from 'react';
import { Sparkles, Star, Smartphone, Tablet, BookOpen, CheckCircle2 } from 'lucide-react';
import { EBOOK_META } from '../data/ebookData';

export const BookMockup: React.FC = () => {
  const coverUrl = EBOOK_META.coverImageUrl;

  return (
    <div className="relative mx-auto max-w-[480px] lg:max-w-[540px] w-full select-none py-6">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#E2D8C0]/70 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-[#C9DFD1]/60 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main 3D Book & Multi-device Composition */}
      <div className="relative flex items-center justify-center">
        
        {/* Main 3D Hardcover Book Container */}
        <div className="relative group z-20">
          
          {/* Real 3D Book Shadow Effect */}
          <div className="absolute -bottom-6 left-6 right-6 h-8 bg-black/25 blur-xl rounded-full transform -rotate-1 pointer-events-none group-hover:scale-105 transition-transform duration-500" />

          {/* Book Wrapper with 3D Angles */}
          <div className="relative transform transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-0 rotate-[-1.5deg]">
            
            {/* Top Tape / Ribbon Sticker */}
            <div className="absolute -top-3.5 right-6 z-30 bg-[#264634] border border-[#1B3525] text-white px-3.5 py-1 rounded-full shadow-lg text-[11px] font-bold tracking-wide flex items-center gap-1.5 transform rotate-2">
              <span className="text-[#FBBF24]">★</span>
              <span>E-Book Digital Best Seller</span>
            </div>

            {/* The 3D Book Structure */}
            <div className="relative flex">
              
              {/* Spine Effect on Left */}
              <div className="w-5 sm:w-6 bg-gradient-to-r from-[#172B1F] via-[#264634] to-[#172B1F] rounded-l-md shadow-2xl flex flex-col justify-between py-4 items-center text-white/40 border-r border-black/20 shrink-0">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="text-[9px] font-extrabold tracking-widest uppercase rotate-90 whitespace-nowrap text-white/60">
                  OBROLAN AYAH DAN ANAK
                </span>
                <span className="w-2 h-2 rounded-full bg-white/20" />
              </div>

              {/* Front Book Cover Frame */}
              <div className="relative w-[260px] xs:w-[290px] sm:w-[320px] md:w-[350px] aspect-[1/1.42] bg-[#FAF7F0] rounded-r-2xl overflow-hidden shadow-2xl border-y border-r border-[#C7BEA9]/80">
                
                {/* Book Cover Image provided by User */}
                <img
                  src={coverUrl}
                  alt="Cover E-Book Obrolan Ayah dan Anak oleh Elhafizh Rahmadhan Nasution"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center block"
                  loading="eager"
                />

                {/* Soft Lighting / Spine Crease Overlay */}
                <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/35 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 left-5 w-1 bg-white/25 pointer-events-none" />

                {/* Gloss / Diagonal Sheen Light Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none mix-blend-overlay" />
                
                {/* Subtle Inner Border */}
                <div className="absolute inset-0 rounded-r-2xl border-l border-white/20 pointer-events-none" />
              </div>

              {/* 3D Pages Thickness Effect on Right & Bottom */}
              <div className="w-3.5 sm:w-4 bg-gradient-to-r from-[#ECE4D0] via-[#FAF6EC] to-[#D9CEB4] rounded-r-sm shadow-md border-y border-r border-[#C4B79A] flex flex-col justify-evenly py-2 shrink-0">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="h-px bg-[#D6CBB0]/60 w-full" />
                ))}
              </div>

            </div>

            {/* Bottom Pages Edge */}
            <div className="h-3 ml-5 mr-3.5 bg-gradient-to-b from-[#ECE4D0] to-[#CFBFA2] rounded-b-sm border-x border-b border-[#B8A686] flex items-center justify-evenly px-2 shadow-inner">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-px h-full bg-[#BFAF95]/50" />
              ))}
            </div>

          </div>
        </div>

        {/* Tablet Mockup - Overlapping Left Bottom */}
        <div className="absolute -left-4 sm:-left-8 bottom-3 sm:bottom-6 w-[120px] sm:w-[155px] bg-[#1A261E] p-1.5 sm:p-2 rounded-xl shadow-2xl border border-[#374B3E] transform rotate-[-8deg] hidden xs:block z-30 transition-transform duration-500 hover:-translate-y-2 hover:rotate-[-4deg]">
          <div className="bg-[#FAF7F0] rounded-lg overflow-hidden border border-[#D5CAAF] relative">
            <div className="h-3 bg-[#EAE2CE] flex items-center justify-between px-1.5 text-[7px] font-bold text-[#6D624C]">
              <Tablet className="w-2.5 h-2.5 text-[#264634]" />
              <span>Tablet / iPad</span>
            </div>
            <div className="aspect-[3/4] overflow-hidden relative">
              <img
                src={coverUrl}
                alt="Tablet Version Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#264634]/15 flex items-end p-1">
                <span className="bg-[#264634] text-white text-[7.5px] font-bold px-1 py-0.5 rounded shadow">
                  PDF Full Color
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Smartphone Mockup - Overlapping Right Bottom */}
        <div className="absolute -right-3 sm:-right-6 -bottom-3 sm:-bottom-4 w-[90px] sm:w-[115px] bg-[#111814] p-1 sm:p-1.5 rounded-2xl shadow-2xl border border-[#3E4E44] transform rotate-[7deg] z-40 transition-transform duration-500 hover:-translate-y-2 hover:rotate-[3deg]">
          <div className="bg-[#FAF7F0] rounded-xl overflow-hidden border border-[#D5CAAF] relative">
            {/* Phone Speaker Notch */}
            <div className="h-2.5 bg-[#111814] flex justify-center items-center">
              <div className="w-4 h-0.5 bg-gray-600 rounded-full" />
            </div>
            <div className="aspect-[9/16] overflow-hidden relative">
              <img
                src={coverUrl}
                alt="Mobile Version Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E3B29] via-[#1E3B29]/80 to-transparent p-1 text-center">
                <span className="text-[7.5px] font-extrabold text-white block leading-tight">
                  Baca di HP
                </span>
                <span className="text-[6.5px] text-[#E0D5BA] block">
                  Praktis & Ringan
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Trust Badges & Highlights under Mockup */}
      <div className="mt-8 flex items-center justify-center gap-3 text-xs font-semibold text-[#5A544A] flex-wrap">
        <div className="flex items-center gap-1.5 bg-[#F4EFE3] px-3 py-1.5 rounded-full border border-[#E3D8BE] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
          <span>Akses Instan & Selamanya</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#F4EFE3] px-3 py-1.5 rounded-full border border-[#E3D8BE] shadow-xs">
          <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
          <span>80+ Halaman Full Color</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#F4EFE3] px-3 py-1.5 rounded-full border border-[#E3D8BE] shadow-xs">
          <BookOpen className="w-3.5 h-3.5 text-[#264634]" />
          <span>33+ Obrolan Emas</span>
        </div>
      </div>
    </div>
  );
};
