import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, BookOpen, Heart, Sparkles, Download, CheckCircle2 } from 'lucide-react';
import { EBOOK_SERIES_DATA, EBOOK_META } from '../data/ebookData';

interface SampleReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollToCheckout: () => void;
}

export const SampleReaderModal: React.FC<SampleReaderModalProps> = ({
  isOpen,
  onClose,
  onScrollToCheckout,
}) => {
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0);

  if (!isOpen) return null;

  const samplePages = [
    {
      title: 'Sampul Depan (Cover Utama)',
      subtitle: 'Obrolan Ayah dan Anak',
      type: 'cover',
      content: (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-56 sm:w-64 aspect-[1/1.42] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D5CAAF] bg-[#FAF7F0] relative">
            <img
              src={EBOOK_META.coverImageUrl}
              alt="Cover E-Book"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/20 pointer-events-none" />
          </div>
          <div className="max-w-md">
            <h4 className="font-heading font-black text-lg text-[#1E3B29]">
              Obrolan Ayah dan Anak
            </h4>
            <p className="text-xs text-[#6B614E] italic mt-1 font-serif-quote">
              “Obrolan sederhana, Makna sepanjang hayat”
            </p>
            <p className="text-xs text-[#264634] font-semibold mt-2">
              Karya Elhafizh Rahmadhan Nasution
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Kata Pengantar (Bagian 1)',
      subtitle: 'Dari Elhafizh Rahmadhan Nasution',
      type: 'preface-1',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-[#3E382E] leading-relaxed font-sans">
          <div className="text-center pb-2 border-b border-[#E8DFC9]">
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#8A5D3B]">
              Bismillah...
            </span>
            <h4 className="font-heading font-black text-xl text-[#264634] mt-1">
              Kata Pengantar
            </h4>
            <p className="text-xs text-[#6E634D] italic">
              Halo Ayah dan Bunda yang hebat 👋
            </p>
          </div>

          <p>
            Perkenalkan, saya <strong>Elhafizh Rahmadhan Nasution</strong>.
          </p>
          <p>
            Saya bukan ustadz. Bukan psikolog. Bukan ahli parenting. Saya juga bukan orang yang merasa sudah berhasil menjadi ayah terbaik.
          </p>
          <p className="bg-[#FAF5E8] p-3 rounded-xl border border-[#E8DFC9] font-medium text-[#264634]">
            Saya hanyalah seorang ayah yang sedang belajar. Belajar memahami anak. Belajar mendengarkan lebih banyak daripada berbicara. Belajar menerima bahwa ternyata menjadi orang tua tidak datang dengan buku petunjuk yang lengkap.
          </p>
          <p>
            Seri eBook ini lahir dari perjalanan belajar tersebut. Kadang saya menemukan bahwa anak-anak sering mengajukan pertanyaan sederhana yang ternyata tidak mudah dijawab.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs pt-1">
            <div className="p-2 bg-[#F6F1E3] rounded-lg border border-[#E3D8BE]">
              🌙 <strong>Seri 1: Mengenal Allah & Ciptaan-Nya</strong>
              <p className="text-[11px] text-[#6E634D] mt-0.5">Melihat dunia dengan rasa kagum & berpikir.</p>
            </div>
            <div className="p-2 bg-[#F6F1E3] rounded-lg border border-[#E3D8BE]">
              🌿 <strong>Seri 2: Adab Harian & Perasaan</strong>
              <p className="text-[11px] text-[#6E634D] mt-0.5">Memahami kebiasaan baik & emosi.</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Kata Pengantar (Bagian 2)',
      subtitle: 'Tujuan & Harapan E-Book Ini',
      type: 'preface-2',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-[#3E382E] leading-relaxed">
          <div className="text-center pb-2 border-b border-[#E8DFC9]">
            <h4 className="font-heading font-black text-xl text-[#264634]">
              Sebuah Jembatan Kecil di Rumah
            </h4>
          </div>

          <p className="italic font-serif-quote text-sm text-[#264634] bg-[#EAF1EC] p-3 rounded-xl border border-[#C6DBCF]">
            “eBook ini tidak dibuat untuk menggurui anak. Bahkan sebenarnya, eBook ini juga tidak dibuat untuk menggurui orang tua.”
          </p>

          <p>
            Saya berharap buku ini bisa menjadi teman ngobrol. Sebuah jembatan kecil yang membantu ayah, ibu, dan anak memiliki lebih banyak percakapan bermakna di rumah.
          </p>

          <p className="font-semibold text-[#1E3B29]">
            Karena sering kali, yang paling dibutuhkan anak bukan jawaban yang sempurna, melainkan seseorang yang mau mendengarkan pertanyaannya.
          </p>

          <p>
            Jika di dalam eBook ini masih ada kekurangan, anggaplah ini bagian dari proses belajar seorang ayah yang masih terus berusaha menjadi lebih baik setiap harinya.
          </p>

          <p className="text-xs text-[#6B5E43] pt-2 border-t border-[#E8DFC9]">
            Selamat membaca dan selamat menikmati setiap obrolan kecil yang mungkin akan menjadi kenangan besar di masa depan.
          </p>
        </div>
      ),
    },
    {
      title: 'Contoh Obrolan Seri 1 (Tauhid)',
      subtitle: 'Pertanyaan #1: Menahan Awan',
      type: 'content-seri-1',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-[#3E382E]">
          <div className="bg-[#264634] text-white p-3 rounded-xl flex items-center justify-between">
            <span className="font-bold text-xs">Seri 1: Mengenal Allah dan Ciptaan-Nya</span>
            <span className="text-[10px] bg-[#3B664E] px-2 py-0.5 rounded">Halaman 1</span>
          </div>

          <div className="bg-[#FAF5E8] p-4 rounded-2xl border-2 border-[#E3D6B8]">
            <span className="text-[11px] font-bold text-[#8A5D3B] uppercase tracking-wider block mb-1">
              Pertanyaan untuk Anak:
            </span>
            <p className="font-heading font-black text-base sm:text-lg text-[#1E3B29] leading-snug">
              “Nak, coba lihat awan di atas, menurutmu bagaimana cara Allah menahan awan itu biar nggak jatuh?”
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-xs text-[#264634] uppercase tracking-wide">
              Bimbingan & Respon Hangat Ayah:
            </h5>
            <p className="text-xs text-[#554E41] leading-relaxed">
              1. Dengarkan jawaban polos anak (apakah karena awan ringan, punya sayap, atau dipegang malaikat).
            </p>
            <p className="text-xs text-[#554E41] leading-relaxed">
              2. Sampaikan dengan takjub: <em>"Subhanallah, Allah menciptakan angin dan hukum udara yang begitu hebat sehingga jutaan ton air bisa melayang di atas kepala kita tanpa menimpa kita."</em>
            </p>
            <p className="text-xs text-[#554E41] leading-relaxed">
              3. Ajak anak membaca doa melihat ciptaan Allah yang agung.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Contoh Obrolan Seri 3 (Adab & Perasaan)',
      subtitle: 'Pertanyaan #27: Rasa Takut Dimarahi',
      type: 'content-seri-3',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-[#3E382E]">
          <div className="bg-[#345A45] text-white p-3 rounded-xl flex items-center justify-between">
            <span className="font-bold text-xs">Seri 3: Adab Harian & Perasaan</span>
            <span className="text-[10px] bg-[#497A5E] px-2 py-0.5 rounded">Halaman 64</span>
          </div>

          <div className="bg-[#FAF5E8] p-4 rounded-2xl border-2 border-[#E3D6B8]">
            <span className="text-[11px] font-bold text-[#8A5D3B] uppercase tracking-wider block mb-1">
              Pertanyaan untuk Anak:
            </span>
            <p className="font-heading font-black text-base sm:text-lg text-[#1E3B29] leading-snug">
              “Kalau adek berbuat salah, rasanya takut dimarahin nggak? Ayah juga suka salah kok, yang penting kita minta ampun sama Allah ya.”
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-xs text-[#264634] uppercase tracking-wide">
              Mengapa Obrolan Ini Sangat Penting?
            </h5>
            <p className="text-xs text-[#554E41] leading-relaxed">
              Pertanyaan ini membuka dinding ketakutan anak. Ketika anak tahu bahwa ayahnya adalah tempat yang aman untuk mengakui kekeliruan, anak tidak akan terdorong untuk berbohong atau menutupi kesalahannya.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Halaman Penutup',
      subtitle: 'Pesan Tulus Dari Halaman Terakhir',
      type: 'closing',
      content: (
        <div className="space-y-4 text-xs sm:text-sm text-[#3E382E] leading-relaxed">
          <div className="text-center pb-2 border-b border-[#E8DFC9]">
            <h4 className="font-heading font-black text-xl text-[#264634]">
              Penutup
            </h4>
            <p className="text-xs text-[#6E634D] italic">
              Sampailah kita di halaman terakhir...
            </p>
          </div>

          <p>
            Jika ada satu hal yang saya pelajari sebagai seorang ayah, itu adalah bahwa <strong>mendidik anak bukan tentang siapa yang paling banyak tahu, melainkan siapa yang paling mau terus belajar.</strong>
          </p>

          <p>
            Anak-anak tumbuh begitu cepat. Hari ini mereka bertanya tentang hal-hal sederhana. Besok mereka mulai memiliki pendapat sendiri. Tanpa terasa, suatu saat mereka akan berdiri sebagai pribadi yang mampu mengambil keputusan untuk hidupnya sendiri.
          </p>

          <div className="bg-[#FAF5E8] p-3 rounded-xl border-l-4 border-[#D97706] text-xs font-serif-quote italic text-[#264634]">
            “Mungkin bagi kita obrolan ini hanya berlangsung beberapa menit. Namun bagi anak, bisa jadi itulah momen yang akan mereka ingat seumur hidup.”
          </div>

          <div className="pt-2 border-t border-[#E8DFC9] flex justify-between items-center text-[11px] text-[#7A7160]">
            <span>Elhafizh Rahmadhan Nasution</span>
            <span className="font-semibold text-[#264634]">Sampai bertemu di seri berikutnya!</span>
          </div>
        </div>
      ),
    },
  ];

  const currentPage = samplePages[currentPageIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#264634] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#D97706]" />
            <div>
              <h3 className="font-heading font-extrabold text-sm sm:text-base leading-tight text-[#F9F7F1]">
                Cuplikan eBook: Obrolan Ayah dan Anak
              </h3>
              <p className="text-[11px] text-[#C5D8CC]">
                {currentPage.title} ({currentPageIndex + 1} dari {samplePages.length})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Page Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-kraft-texture">
          {currentPage.content}
        </div>

        {/* Modal Footer / Navigation & CTA */}
        <div className="bg-[#F6F1E3] border-t border-[#E3D9C3] px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Page Step Buttons */}
          <div className="flex items-center gap-2">
            <button
              disabled={currentPageIndex === 0}
              onClick={() => setCurrentPageIndex((prev) => Math.max(0, prev - 1))}
              className="px-3 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#DDD2BA] text-xs font-bold text-[#3D372E] disabled:opacity-40 hover:bg-[#FAF6EC] cursor-pointer flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Sebelumnya
            </button>

            <span className="text-xs font-mono font-bold text-[#7A7160]">
              {currentPageIndex + 1} / {samplePages.length}
            </span>

            <button
              disabled={currentPageIndex === samplePages.length - 1}
              onClick={() => setCurrentPageIndex((prev) => Math.min(samplePages.length - 1, prev + 1))}
              className="px-3 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#DDD2BA] text-xs font-bold text-[#3D372E] disabled:opacity-40 hover:bg-[#FAF6EC] cursor-pointer flex items-center gap-1"
            >
              Berikutnya
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Buy CTA */}
          <button
            onClick={() => {
              onClose();
              onScrollToCheckout();
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white text-xs font-bold shadow transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Miliki Versi Lengkap 80+ Halaman (Rp 49.000)</span>
          </button>

        </div>

      </div>
    </div>
  );
};
