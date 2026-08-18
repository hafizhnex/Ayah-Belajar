import React from 'react';
import { AlertCircle, HelpCircle, HeartHandshake, Sparkles, Flame, Clock } from 'lucide-react';

export const PainPoints: React.FC = () => {
  return (
    <section id="kenapa-buku-ini" className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DEC9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0D5BA] text-[#5D5036] text-xs font-bold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Sentuhan Realita Seorang Ayah</span>
          </div>
          
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight leading-snug">
            Apakah Ayah Pernah Merasakan Hal-Hal Ini di Rumah?
          </h2>
          
          <p className="mt-3 text-sm sm:text-base text-[#615B50] leading-relaxed">
            Menjadi orang tua memang tidak pernah datang dengan buku panduan yang lengkap. Namun anak-anak tumbuh begitu cepat tanpa menunggu kita siap.
          </p>
        </div>

        {/* 4 Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Card 1 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#E3D9C3] shadow-xs relative overflow-hidden group hover:border-[#264634]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#F8E7E7] text-[#C53030] flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#264634] mb-2">
              Bingung Mau Mulai Ngobrol Apa Selain Tanya "Udah Belajar?"
            </h3>
            <p className="text-sm text-[#5B554B] leading-relaxed">
              Pulang kerja dalam keadaan lelah. Mau dekat dengan anak, tapi bingung topik pembicaraan. Akhirnya komunikasi hanya seputar: <em>"Udah makan belum?", "Jangan main HP terus ya,"</em> atau <em>"Tadi di sekolah ngapain aja?"</em>
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#E3D9C3] shadow-xs relative overflow-hidden group hover:border-[#264634]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#264634] mb-2">
              Waktu Begitu Cepat, Takut Melewatkan Masa Emasnya
            </h3>
            <p className="text-sm text-[#5B554B] leading-relaxed">
              Hari ini mereka masih bertanya tentang langit dan semut. Besok mereka sudah remaja dan punya rahasia sendiri. Jika jiwa Ayah tidak hadir saat ini, kelak anak akan mencari tempat curhat dan validasi di luar rumah.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#E3D9C3] shadow-xs relative overflow-hidden group hover:border-[#264634]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#E8F0E9] text-[#264634] flex items-center justify-center mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#264634] mb-2">
              Bingung Menjawab Pertanyaan Kritis Anak Seputar Agama
            </h3>
            <p className="text-sm text-[#5B554B] leading-relaxed">
              Saat anak bertanya <em>"Kenapa Allah ciptain malam?", "Kenapa Allah nggak kelihatan?", "Kenapa kita harus sayang sama Ibu?"</em>, kita sering bingung menjelaskan dengan bahasa anak yang sederhana dan menyentuh hati.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#E3D9C3] shadow-xs relative overflow-hidden group hover:border-[#264634]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#F0EAE1] text-[#8A5D3B] flex items-center justify-center mb-4">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-[#264634] mb-2">
              Sering Merasa Bersalah Karena Kurang Sabar & Mudah Emosi
            </h3>
            <p className="text-sm text-[#5B554B] leading-relaxed">
              Kadang tanpa sengaja bersuara tinggi saat anak berbuat salah atau menumpahkan minuman. Di malam hari saat anak tertidur lelap, timbul rasa sesal dan rindu ingin memeluknya erat dengan penuh kelembutan.
            </p>
          </div>

        </div>

        {/* Breakthrough Callout */}
        <div className="mt-12 bg-[#264634] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#375F48] relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-[#345A45]/40 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D664F] text-[#F5EFEB] text-xs font-bold tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              Kabar Baiknya...
            </div>
            
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#F9F7F1] leading-tight">
              Anak-Anak Tidak Membutuhkan Orang Tua yang Sempurna.
            </h3>
            
            <p className="mt-3 text-sm sm:text-base text-[#D4E2D8] font-serif-quote italic leading-relaxed">
              “Mereka hanya membutuhkan orang tua yang mau hadir, mendengar pertanyaannya dengan tulus, dan bertumbuh bersama mereka.”
            </p>

            <div className="mt-6 pt-5 border-t border-[#3B664E] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#B7CFBE]">
                eBook <strong>Obrolan Ayah dan Anak</strong> hadir sebagai jembatan sederhana untuk membuka pintu hati buah hati Anda malam ini.
              </p>
              <a
                href="#coba-obrolan"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-bold transition-all shadow cursor-pointer"
              >
                Coba Simulasi Obrolan Sekarang &darr;
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
