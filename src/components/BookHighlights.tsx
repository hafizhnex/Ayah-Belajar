import React from 'react';
import { Heart, Compass, MessageCircleHeart, BookCheck, Sparkles, CheckCircle } from 'lucide-react';

export const BookHighlights: React.FC = () => {
  const highlights = [
    {
      icon: MessageCircleHeart,
      title: 'Tidak Menggurui, Mengalir Alami',
      desc: 'Buku ini tidak memposisikan Ayah sebagai penceramah kaku, melainkan teman ngobrol yang penasaran dan siap mendengarkan imajinasi serta isi hati anak.',
      tag: 'Gaya Bahasa Ramah Anak'
    },
    {
      icon: Compass,
      title: 'Menanamkan Aqidah & Tauhid Lewat Hal Sehari-hari',
      desc: 'Membahas ciptaan Allah dari mangga yang manis, awan yang melayang, nafas saat tidur lelap, hingga malam yang tenang. Mengaitkan sains dan kebesaran Allah secara natural.',
      tag: 'Tafakkur Alam'
    },
    {
      icon: Heart,
      title: 'Menguatkan Adab & Regulasi Emosi',
      desc: 'Membimbing anak memahami emosi sedih, takut, marah, hingga kesalahan tanpa rasa terancam. Mengajarkan sunnah makan tangan kanan, kejujuran, dan empati.',
      tag: 'Karakter & Akhlak'
    },
    {
      icon: BookCheck,
      title: 'Dilengkapi Tips & Panduan Respon Ayah',
      desc: 'Setiap pertanyaan dilengkapi konteks waktu terbaik (bedtime, meja makan, perjalanan) dan inspirasi jawaban lembut yang bisa Ayah sampaikan ke anak.',
      tag: 'Praktis & Siap Pakai'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#FBF9F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Mengapa Buku Ini Sangat Berbeda?</span>
          </div>
          
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Sebuah Jembatan Kecil Menuju Rumah Tangga yang Penuh Kehangatan
          </h2>
          
          <p className="mt-3 text-sm sm:text-base text-[#615B50]">
            Bukan sekadar lembaran teori, melainkan kumpulan 33 kunci pembuka pintu komunikasi antara hati Ayah dan jiwa sang anak.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E8DFC9] shadow-xs hover:shadow-md hover:border-[#264634]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#264634] text-white flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-6 h-6 text-[#F5EFEB]" />
                  </div>
                  
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#F4EFE3] text-[#6B5E43] text-[11px] font-bold tracking-wide uppercase mb-2.5">
                    {item.tag}
                  </span>

                  <h3 className="font-heading font-bold text-lg text-[#264634] leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5B554B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F0E8D7] flex items-center gap-1.5 text-xs text-[#264634] font-semibold">
                  <CheckCircle className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Siap dipraktekkan malam ini</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Highlight Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#264634] via-[#2F543F] to-[#1E3B29] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-heading font-extrabold text-xl text-[#F9F7F1]">
              Cukup 5-10 Menit Setiap Malam Sebelum Tidur
            </h4>
            <p className="text-xs sm:text-sm text-[#D1E0D6]">
              Pilih 1 pertanyaan, dengarkan anak Anda bercerita, dan rasakan betapa dalamnya rasa cinta yang tumbuh di antara kalian berdua.
            </p>
          </div>
          <a
            href="#coba-obrolan"
            className="px-5 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-bold shadow transition-transform active:scale-95 shrink-0"
          >
            Coba Kartu Obrolan &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
