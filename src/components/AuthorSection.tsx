import React from 'react';
import { AUTHOR_BIO, EBOOK_META } from '../data/ebookData';
import { Heart, Instagram, Facebook, Sparkles, MessageCircle, Quote } from 'lucide-react';

export const AuthorSection: React.FC = () => {
  return (
    <section id="penulis" className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DFC9] relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#E0D5BA]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#264634] text-white text-xs font-bold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
            <span>Mengenal Penulis</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Ebook Ini Dibuat Oleh Ayah yang Sedang Belajar
          </h2>
        </div>

        {/* Author Presentation Card */}
        <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-10 shadow-lg relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Author Visual & Social Links */}
            <div className="lg:col-span-5 text-center flex flex-col items-center">
              
              {/* Profile Photo Frame */}
              <div className="relative mb-5">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-b from-[#264634] to-[#182C20] p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-full bg-[#EAE2D0] overflow-hidden border-2 border-[#D5C9AE] relative">
                    <img
                      src={AUTHOR_BIO.avatarUrl}
                      alt={AUTHOR_BIO.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Badge attached to avatar */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#D97706] text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow border border-white">
                  Seorang Ayah yang Sedang Belajar
                </div>
              </div>

              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#1E3B29]">
                {AUTHOR_BIO.name}
              </h3>
              
              <p className="text-xs text-[#7A7160] mt-1 mb-5">
                Penulis eBook <span className="font-semibold text-[#264634]">"33+ Obrolan Ayah dan Anak"</span>
              </p>

              {/* Social Channels */}
              <div className="w-full max-w-xs space-y-2 text-xs">
                <a
                  href={EBOOK_META.socialMedia.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#F6F1E3] hover:bg-[#ECE4D0] border border-[#DDD2BA] text-[#3D3526] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center">
                      <Instagram className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-bold">Instagram</span>
                  </div>
                  <span className="font-mono text-[#6E634D]">{EBOOK_META.socialMedia.instagram}</span>
                </a>

                <a
                  href={EBOOK_META.socialMedia.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#F6F1E3] hover:bg-[#ECE4D0] border border-[#DDD2BA] text-[#3D3526] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-black text-white flex items-center justify-center font-bold text-[10px]">
                      Tik
                    </div>
                    <span className="font-bold">TikTok</span>
                  </div>
                  <span className="font-mono text-[#6E634D]">{EBOOK_META.socialMedia.tiktok}</span>
                </a>

                <a
                  href={EBOOK_META.socialMedia.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#F6F1E3] hover:bg-[#ECE4D0] border border-[#DDD2BA] text-[#3D3526] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-[#1877F2] text-white flex items-center justify-center">
                      <Facebook className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-bold">Facebook</span>
                  </div>
                  <span className="font-mono text-[#6E634D]">{EBOOK_META.socialMedia.facebook}</span>
                </a>
              </div>

            </div>

            {/* Right: Author Letter / Sincere Note */}
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#4A443A] leading-relaxed">
              
              {/* Honest Confession */}
              <div className="space-y-1.5 text-base sm:text-lg text-[#332E27]">
                <p className="font-medium">Saya bukan ustadz.</p>
                <p className="font-medium">Saya bukan psikolog.</p>
                <p className="font-medium">Saya bukan ahli parenting.</p>
                <p className="font-bold text-[#1E3B29] pt-1">
                  Saya hanya seorang ayah yang sedang belajar mendekatkan hati dengan anak.
                </p>
              </div>

              {/* Transition to book creation */}
              <div className="pt-3 border-t border-[#EBE3D0]">
                <p className="text-sm font-semibold text-[#8A5D3B]">Karena itulah saya menyusun:</p>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-[#1E3B29] mt-1 flex items-center gap-2">
                  <span>📖 Obrolan Ayah dan Anak</span>
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#5C554B]">
                Berisi 33+ pertanyaan sederhana yang membantu Ayah mengajak anak berbicara tentang:
              </p>

              {/* 5 Core Checklist Topics */}
              <div className="bg-[#FAF7EE] p-4 sm:p-5 rounded-2xl border border-[#E5DAC0] space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-[#15803D] text-base">✅</span>
                  <span>Mengenal Allah dan ciptaan-Nya</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-[#15803D] text-base">✅</span>
                  <span>Cinta Rasulullah dan keluarga</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-[#15803D] text-base">✅</span>
                  <span>Adab harian</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-[#15803D] text-base">✅</span>
                  <span>Perasaan dan kehidupan sehari-hari</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-[#15803D] text-base">✅</span>
                  <span>Rasa syukur, empati, dan kejujuran</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-[#7A7160]">
                <span>Jazakumullahu khairan katsiran.</span>
                <span className="font-bold text-[#264634]">— Salam hangat sekeluarga</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
