import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { BookHighlights } from './components/BookHighlights';
import { InteractiveObrolanCard } from './components/InteractiveObrolanCard';
import { TableOfContents } from './components/TableOfContents';
import { AuthorSection } from './components/AuthorSection';
import { BonusSection } from './components/BonusSection';
import { EmotionalReflection } from './components/EmotionalReflection';
import { Testimonials } from './components/Testimonials';
import { PricingCheckout } from './components/PricingCheckout';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { SampleReaderModal } from './components/SampleReaderModal';
import { SuccessDownloadModal } from './components/SuccessDownloadModal';
import { StickyBottomCTA } from './components/StickyBottomCTA';
import { OrderData } from './types';

export function App() {
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState<OrderData | null>(null);

  const scrollToCheckout = () => {
    const el = document.getElementById('checkout');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSample = () => {
    setIsSampleModalOpen(true);
  };

  const handleCloseSample = () => {
    setIsSampleModalOpen(false);
  };

  const handleOrderSuccess = (order: OrderData) => {
    setSuccessOrder(order);
  };

  const handleCloseSuccess = () => {
    setSuccessOrder(null);
  };

  return (
    <div className="min-h-screen bg-kraft-texture text-[#2C2B29] font-sans selection:bg-[#264634] selection:text-white relative">
      
      {/* Navigation */}
      <Navbar onOpenSample={handleOpenSample} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenSample={handleOpenSample}
          onScrollToCheckout={scrollToCheckout}
        />

        {/* 2. Sentuhan Realita / Pain Points */}
        <PainPoints />

        {/* 3. Keunggulan & Mengapa Buku Ini Berbeda */}
        <BookHighlights />

        {/* 4. Simulasi Kartu Obrolan Interaktif */}
        <InteractiveObrolanCard />

        {/* 5. Daftar Isi Lengkap (33 Pertanyaan) */}
        <TableOfContents
          onOpenSample={handleOpenSample}
          onScrollToCheckout={scrollToCheckout}
        />

        {/* 6. Mengenal Penulis (Elhafizh Rahmadhan Nasution) */}
        <AuthorSection />

        {/* 7. Bonus Eksklusif Peluncuran */}
        <BonusSection onScrollToCheckout={scrollToCheckout} />

        {/* 8. Refleksi Emosional - Pesan Cinta untuk Ayah */}
        <EmotionalReflection onScrollToCheckout={scrollToCheckout} />

        {/* 9. Cerita & Testimoni Pembaca */}
        <Testimonials />

        {/* 10. Formulir Pemesanan & Checkout */}
        <PricingCheckout onSuccessOrder={handleOrderSuccess} />

        {/* 11. Tanya Jawab (FAQ) */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom CTA for Conversions */}
      <StickyBottomCTA
        onScrollToCheckout={scrollToCheckout}
        onOpenSample={handleOpenSample}
      />

      {/* Modal: Cuplikan eBook Flipbook */}
      <SampleReaderModal
        isOpen={isSampleModalOpen}
        onClose={handleCloseSample}
        onScrollToCheckout={scrollToCheckout}
      />

      {/* Modal: Konfirmasi & Download Sukses */}
      <SuccessDownloadModal
        order={successOrder}
        onClose={handleCloseSuccess}
      />

    </div>
  );
}

export default App;
