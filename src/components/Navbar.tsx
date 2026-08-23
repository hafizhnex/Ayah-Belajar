import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, ShoppingBag, Menu, X, Heart } from 'lucide-react';

interface NavbarProps {
  onOpenSample: () => void;
  onScrollToCheckout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSample, onScrollToCheckout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Notification Announcement */}
      <div className="bg-[#264634] text-[#E7E2D6] py-2.5 px-4 text-xs sm:text-sm text-center font-medium border-b border-[#3B5B43]/40">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#D97706] text-white font-bold text-[11px] uppercase tracking-wider animate-pulse">
            Promo Terbatas
          </span>
          <span>Diskon 67% Peluncuran Perdana — Ebook 33+ Obrolan Ayah dan Anak</span>
          <button
            onClick={onScrollToCheckout}
            className="underline underline-offset-2 hover:text-white font-bold transition-colors cursor-pointer ml-1"
          >
            Klaim Rp 49.000 &rarr;
          </button>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FBF9F4]/95 backdrop-blur-md shadow-sm border-b border-[#E6E0D2] py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#264634] flex items-center justify-center text-[#E7E2D6] shadow-sm group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-[#F5EFEB]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-lg sm:text-xl text-[#264634] tracking-tight">
                  Obrolan Ayah & Anak
                </span>
                <Heart className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              </div>
              <p className="text-[11px] text-[#6B655B] -mt-1 hidden sm:block">
                Karya Elhafizh Rahmadhan Nasution
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A463F]">
            <a href="#kenapa-buku-ini" className="hover:text-[#264634] transition-colors">
              Pesan Penting
            </a>
            <a href="#isi-buku" className="hover:text-[#264634] transition-colors">
              Daftar Isi (33 Seri)
            </a>
            <a href="#coba-obrolan" className="hover:text-[#264634] transition-colors flex items-center gap-1 text-[#264634] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              Simulasi Obrolan
            </a>
            <a href="#penulis" className="hover:text-[#264634] transition-colors">
              Tentang Penulis
            </a>
            <a href="#testimoni" className="hover:text-[#264634] transition-colors">
              Cerita Ayah Bunda
            </a>
            <a href="#faq" className="hover:text-[#264634] transition-colors">
              FAQ
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="btn-preview-sample"
              onClick={onOpenSample}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#264634] bg-[#E7EFE9] hover:bg-[#D9E6DC] rounded-xl transition-all border border-[#264634]/15 cursor-pointer hidden sm:flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Baca Cuplikan</span>
            </button>

            <button
              id="btn-nav-buy"
              onClick={onScrollToCheckout}
              className="px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-[#264634] hover:bg-[#1E3628] rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-[#D97706]" />
              <span>Dapatkan eBook</span>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#4A463F] hover:bg-[#EAE4D5] md:hidden cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FBF9F4] border-b border-[#E6E0D2] px-4 pt-3 pb-5 space-y-3 animate-in fade-in slide-in-from-top-2">
            <a
              href="#kenapa-buku-ini"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A463F] hover:text-[#264634]"
            >
              Pesan Penting Ayah
            </a>
            <a
              href="#isi-buku"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A463F] hover:text-[#264634]"
            >
              Daftar Isi (33 Seri Lengkap)
            </a>
            <a
              href="#coba-obrolan"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#264634] flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              Simulasi Obrolan Malam Ini
            </a>
            <a
              href="#penulis"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A463F] hover:text-[#264634]"
            >
              Tentang Penulis (Elhafizh Nasution)
            </a>
            <a
              href="#testimoni"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A463F] hover:text-[#264634]"
            >
              Cerita Ayah & Bunda
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A463F] hover:text-[#264634]"
            >
              Tanya Jawab (FAQ)
            </a>

            <div className="pt-2 border-t border-[#E6E0D2] flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSample();
                }}
                className="flex-1 py-2.5 text-xs font-semibold text-[#264634] bg-[#E7EFE9] rounded-xl flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                Baca Cuplikan
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToCheckout();
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-[#264634] rounded-xl flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-4 h-4 text-[#D97706]" />
                Beli Rp 49.000
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
