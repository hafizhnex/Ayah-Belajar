import React from 'react';
import { Heart, MessageSquareX, Sparkles, MessageCircleHeart } from 'lucide-react';

export const PainPoints: React.FC = () => {
  return (
    <section id="kenapa-buku-ini" className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DEC9] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0D5BA] text-[#5D5036] text-xs font-bold uppercase tracking-wider mb-3.5">
            <Heart className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
            <span>Refleksi Hati Ayah</span>
          </div>
          
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight leading-snug">
            Kadang Masalahnya Bukan Karena Kita Tidak Sayang
          </h2>
        </div>

        {/* Narrative Flow Box */}
        <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 border-2 border-[#D8CDAF] shadow-md space-y-8">
          
          {/* Sincere Affirmation */}
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1E3B29]">
              Kita sayang.
            </p>
            <p className="font-heading font-black text-3xl sm:text-4xl text-[#8A5D3B]">
              Sangat sayang.
            </p>
            <p className="text-base sm:text-lg text-[#5B554B] pt-2">
              Tapi sering kali kita kehabisan ide untuk memulai percakapan.
            </p>
          </div>

          {/* Routine Questions Contrast */}
          <div className="bg-[#F8F4EA] rounded-2xl p-6 sm:p-8 border border-[#E5DAC0]">
            <div className="flex items-center gap-2 mb-4 text-[#8A5D3B] font-bold text-xs uppercase tracking-wider">
              <MessageSquareX className="w-4 h-4 text-[#C53030]" />
              <span>Akhirnya yang sering keluar hanya pertanyaan yang itu-itu saja:</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="bg-white p-4 rounded-xl border border-[#D5CAAF] text-center shadow-2xs">
                <span className="text-sm sm:text-base font-bold text-[#3A352C]">
                  “Udah belajar belum?”
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#D5CAAF] text-center shadow-2xs">
                <span className="text-sm sm:text-base font-bold text-[#3A352C]">
                  “Jangan main terus.”
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#D5CAAF] text-center shadow-2xs">
                <span className="text-sm sm:text-base font-bold text-[#3A352C]">
                  “Hati-hati ya.”
                </span>
              </div>
            </div>
          </div>

          {/* Core Realization Callout */}
          <div className="bg-[#264634] text-white rounded-2xl p-6 sm:p-8 text-center space-y-3 shadow-lg">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#3D664F] text-[#F5EFEB] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Kunci Kedekatan Sejati</span>
            </div>
            
            <p className="font-heading font-black text-xl sm:text-2xl md:text-3xl text-[#F9F7F1] leading-snug">
              Padahal kedekatan lahir dari obrolan-obrolan kecil yang dilakukan setiap hari.
            </p>
            
            <p className="text-xs sm:text-sm text-[#C5D8CC] max-w-xl mx-auto pt-1 font-serif-quote italic">
              “Bukan ceramah panjang, melainkan percakapan hangat yang membuat anak merasa didengar dan aman bersama Ayah.”
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
