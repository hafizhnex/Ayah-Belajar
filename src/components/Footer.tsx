import React from 'react';
import { EBOOK_META } from '../data/ebookData';
import { Heart, BookOpen, Instagram, Facebook, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E3628] text-[#E0EAE3] pt-16 pb-24 sm:pb-16 border-t border-[#2F4D3B] relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#264634]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Closing Excerpt from Penutup */}
        <div className="bg-[#264634]/80 rounded-3xl p-6 sm:p-10 border border-[#3C634E] text-center max-w-3xl mx-auto mb-12 shadow-md">
          <Heart className="w-6 h-6 fill-[#D97706] text-[#D97706] mx-auto mb-3" />
          <p className="font-serif-quote italic text-sm sm:text-base text-[#F4EFEB] leading-relaxed">
            “Jika suatu hari nanti anak-anak kita tumbuh menjadi pribadi yang berakhlak baik, berani berpikir, mampu memahami perasaannya, serta memiliki hubungan yang hangat dengan keluarganya, maka semua obrolan kecil yang pernah kita lakukan tidak akan pernah sia-sia.”
          </p>
          <div className="mt-4 text-xs text-[#B8CFC2] font-semibold">
            — Elhafizh Rahmadhan Nasution (Penutup Halaman eBook)
          </div>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-[#2D4E3A] text-xs">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#D97706] text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-heading font-extrabold text-base text-white">
                {EBOOK_META.title}
              </span>
            </div>
            <p className="text-[#AEC7B7] leading-relaxed">
              Panduan 33+ obrolan ringan dari hati ke hati untuk menumbuhkan iman, adab, dan kasih sayang antara Ayah dan Anak di setiap waktu.
            </p>
            <p className="text-[11px] text-[#8EA898]">
              ISBN: {EBOOK_META.isbn} • Hak Cipta Dilindungi Undang-Undang
            </p>
          </div>

          {/* Col 2: Seri Obrolan */}
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              3 Seri Pembahasan
            </h4>
            <ul className="space-y-1.5 text-[#B8D3C3]">
              <li>🌙 Seri 1: Mengenal Allah dan Ciptaan-Nya (Tafakkur & Tauhid)</li>
              <li>❤️ Seri 2: Cinta Rasulullah dan Keluarga (Mahabbah Nabi)</li>
              <li>🌿 Seri 3: Adab Harian dan Perasaan (Regulasi Emosi & Karakter)</li>
            </ul>
          </div>

          {/* Col 3: Penulis & Media Sosial */}
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Sosial Media Penulis
            </h4>
            <p className="text-[#AEC7B7]">
              Mari terus belajar, berbagi, dan bertumbuh bersama:
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-[#D4E6DC]">
              <a
                href={EBOOK_META.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-2 font-semibold text-[#FBBF24]"
              >
                <span>🛒 Checkout via Lynk.id</span>
              </a>
              <a
                href={`https://wa.me/${EBOOK_META.whatsappAdmin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-2 text-[#4ADE80]"
              >
                <span>💬 WhatsApp Admin: 0821-7453-0840</span>
              </a>
              <a
                href={EBOOK_META.socialMedia.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-2 mt-1"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Instagram: {EBOOK_META.socialMedia.instagram}</span>
              </a>
              <a
                href={EBOOK_META.socialMedia.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-2"
              >
                <span className="text-[10px] font-bold bg-[#D97706] text-black px-1 rounded">TT</span>
                <span>TikTok: {EBOOK_META.socialMedia.tiktok}</span>
              </a>
              <a
                href={EBOOK_META.socialMedia.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-2"
              >
                <Facebook className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Facebook: {EBOOK_META.socialMedia.facebook}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 text-center text-[11px] text-[#86A391] flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            &copy; {new Date().getFullYear()} Obrolan Ayah dan Anak by Elhafizh Rahmadhan Nasution. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-[#D97706]">
            <Heart className="w-3.5 h-3.5 fill-[#D97706]" />
            <span>Dibuat dengan cinta untuk keluarga Muslim Indonesia</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
