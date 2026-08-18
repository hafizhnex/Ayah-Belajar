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
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#264634] text-white text-xs font-bold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
            <span>Mengenal Sang Penulis</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Dari Hati Seorang Ayah yang Sedang Belajar
          </h2>
          
          <p className="mt-3 text-sm text-[#615B50]">
            Buku ini bukan dibuat oleh pakar yang menggurui, melainkan oleh seorang ayah yang terus berjuang menghadirkan cinta terbaik untuk keluarganya.
          </p>
        </div>

        {/* Author Presentation Card */}
        <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-10 shadow-lg relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Author Visual & Social Links */}
            <div className="lg:col-span-5 text-center flex flex-col items-center">
              
              {/* Illustration Avatar Frame */}
              <div className="relative mb-5">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-b from-[#264634] to-[#182C20] p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-full bg-[#EAE2D0] flex flex-col items-center justify-center p-4 border-2 border-[#D5C9AE] overflow-hidden relative">
                    <div className="w-20 h-20 rounded-full bg-[#264634] text-white flex items-center justify-center mb-2 shadow-inner">
                      <Quote className="w-10 h-10 text-[#F5EFEB]/90" />
                    </div>
                    <span className="font-heading font-black text-sm text-[#264634] text-center leading-tight">
                      Elhafizh R. Nasution
                    </span>
                    <span className="text-[10px] text-[#6B5F48] mt-0.5">
                      Ayah & Penulis
                    </span>
                  </div>
                </div>

                {/* Badge attached to avatar */}
                <div className="absolute -bottom-2 bg-[#D97706] text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow border border-white">
                  Seorang Ayah yang Sedang Belajar
                </div>
              </div>

              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#1E3B29]">
                {AUTHOR_BIO.name}
              </h3>
              
              <p className="text-xs text-[#7A7160] mt-1 mb-5">
                Penulis Seri eBook <span className="font-semibold text-[#264634]">"Obrolan Ayah dan Anak"</span>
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
            <div className="lg:col-span-7 space-y-4 text-sm text-[#4A443A] leading-relaxed">
              
              <div className="bg-[#F6F1E3] p-4 sm:p-5 rounded-2xl border-l-4 border-[#264634] mb-4">
                <p className="font-serif-quote italic text-base sm:text-lg text-[#1E3B29] font-medium leading-snug">
                  “{AUTHOR_BIO.quote}”
                </p>
              </div>

              <p className="font-bold text-[#1E3B29] text-base">
                Bismillah... Halo Ayah dan Bunda yang hebat.
              </p>

              <p>
                Saya bukan ustadz. Bukan psikolog. Bukan ahli parenting. Saya juga bukan orang yang merasa sudah berhasil menjadi ayah terbaik. <strong>Saya hanyalah seorang ayah yang sedang belajar.</strong>
              </p>

              <p>
                Belajar memahami anak. Belajar mendengarkan lebih banyak daripada berbicara. Belajar menerima bahwa ternyata menjadi orang tua tidak datang dengan buku petunjuk yang lengkap.
              </p>

              <p>
                Seri eBook ini lahir dari perjalanan belajar tersebut. Kadang saya menemukan bahwa anak-anak sering mengajukan pertanyaan sederhana yang ternyata tidak mudah dijawab. Pertanyaan tentang langit, hewan, hujan, rasa takut, rasa sedih, rasa marah, hingga hal-hal yang sering kita anggap biasa sehari-hari.
              </p>

              <p className="bg-[#FAF7EE] p-4 rounded-xl border border-[#EBE3D0] italic text-[#3B5B43]">
                “eBook ini tidak dibuat untuk menggurui anak atau orang tua. Saya berharap buku ini menjadi teman ngobrol—jembatan kecil yang membantu ayah, ibu, dan anak memiliki lebih banyak percakapan bermakna di rumah.”
              </p>

              <div className="pt-4 border-t border-[#EAE2CD] flex items-center justify-between text-xs text-[#7A7160]">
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
