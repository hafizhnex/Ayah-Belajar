import React, { useState } from 'react';
import { PRICING_PLANS, EBOOK_META } from '../data/ebookData';
import { OrderData } from '../types';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Lock,
  ArrowRight,
  ExternalLink,
  Zap,
  HelpCircle,
  BookOpen
} from 'lucide-react';

interface PricingCheckoutProps {
  onSuccessOrder?: (order: OrderData) => void;
}

export const PricingCheckout: React.FC<PricingCheckoutProps> = ({ onSuccessOrder }) => {
  const plan = PRICING_PLANS[0];

  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    childName: '',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#264634', '#D97706', '#8A5D3B', '#15803D'],
      });
    } catch {}
  };

  const handleLynkClick = () => {
    triggerConfetti();
    if (onSuccessOrder) {
      onSuccessOrder({
        fullName: formData.fullName || 'Pembeli Lynk.id',
        whatsapp: formData.whatsapp || '-',
        email: '',
        childName: formData.childName || '',
        childAge: '',
        planId: plan.id,
        paymentMethod: 'lynk_id',
        notes: '',
      });
    }
    window.open(EBOOK_META.checkoutUrl, '_blank');
  };

  const handleWhatsAppWithData = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      errors.fullName = 'Mohon isi nama Ayah / Bunda';
    }
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    triggerConfetti();

    const textMsg = `*Halo Admin / Kak Elhafizh Nasution!* %0A%0ASaya ingin memesan eBook *33+ Obrolan Ayah dan Anak* (Rp 49.000):%0A%0A*Data Pemesan:*%0A- Nama: ${encodeURIComponent(
      formData.fullName
    )}${formData.whatsapp ? `%0A- No. WhatsApp: ${encodeURIComponent(formData.whatsapp)}` : ''}${
      formData.childName ? `%0A- Nama Anak: ${encodeURIComponent(formData.childName)}` : ''
    }%0A- Paket: Ebook 33+ Obrolan Ayah dan Anak + Bonus E-PDF Siap Cetak%0A- Harga Promo: Rp 49.000%0A%0AMohon bantuan info nomor rekening pembayaran dan pengiriman file eBook-nya ya. Terima kasih! 🙏`;

    if (onSuccessOrder) {
      onSuccessOrder({
        fullName: formData.fullName,
        whatsapp: formData.whatsapp || '-',
        email: '',
        childName: formData.childName || '',
        childAge: '',
        planId: plan.id,
        paymentMethod: 'whatsapp_manual',
        notes: '',
      });
    }

    setTimeout(() => {
      window.open(`https://wa.me/${EBOOK_META.whatsappAdmin}?text=${textMsg}`, '_blank');
    }, 400);
  };

  const handleDirectWhatsApp = () => {
    triggerConfetti();
    const defaultMsg = `Halo Admin, saya mau pesan Ebook 33+ Obrolan Ayah dan Anak (Rp 49.000). Mohon info rekening/pembayarannya ya.`;
    window.open(`https://wa.me/${EBOOK_META.whatsappAdmin}?text=${encodeURIComponent(defaultMsg)}`, '_blank');
  };

  return (
    <section id="checkout" className="py-16 sm:py-24 bg-[#FBF9F4] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#264634] text-white text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Pemesanan Ebook</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#1E3B29] tracking-tight">
            Hanya Rp49.000
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#615B50] font-medium">
            Investasi kecil untuk kedekatan hangat seumur hidup bersama buah hati tercinta.
          </p>
        </div>

        {/* 2-Column Pricing & Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Package Summary & Slogan */}
          <div className="lg:col-span-5 bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-8 shadow-md space-y-6">
            
            {/* Package Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#EAE1CC] pb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-14 sm:w-16 aspect-[1/1.4] rounded-lg overflow-hidden border border-[#D5CAAF] shadow shrink-0 bg-[#F4EFE3]">
                  <img
                    src={EBOOK_META.coverImageUrl}
                    alt="Cover E-Book"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#264634] text-white text-[11px] font-extrabold uppercase tracking-wide">
                    Paket Lengkap
                  </span>
                  <h3 className="font-heading font-black text-lg sm:text-xl text-[#1E3B29] mt-1">
                    33+ Obrolan Ayah dan Anak
                  </h3>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs text-[#8C8474] line-through font-semibold block">
                  Rp 149.000
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1E3B29]">
                  Rp 49.000
                </span>
              </div>
            </div>

            {/* Checklist: Yang Anda Dapatkan */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#7A6E55]">
                Yang Anda Dapatkan:
              </div>

              <div className="bg-[#F8F5EC] p-4 rounded-2xl border border-[#E3D8BE] space-y-3">
                <div className="flex items-start gap-3 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <span className="text-lg leading-none">📖</span>
                  <span>Ebook Digital "33+ Obrolan Ayah dan Anak" (Full Color)</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm font-bold text-[#D97706]">
                  <span className="text-lg leading-none">🎁</span>
                  <span>Bonus E-PDF Siap Cetak (Bisa Dipajang di Rumah)</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-[#3D372E]">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>Akses instan selamanya & kompatibel di HP, Tablet, Laptop</span>
                </div>
              </div>
            </div>

            {/* Sincere Slogan Quote Box */}
            <div className="bg-[#FAF7EE] p-5 rounded-2xl border border-[#E7DDCA] space-y-2.5 text-xs sm:text-sm text-[#474136] leading-relaxed">
              <p className="font-semibold text-[#1E3B29]">
                Mulailah membangun kedekatan dengan anak melalui percakapan sederhana setiap hari.
              </p>
              <p className="italic font-serif-quote">
                “Karena kedekatan tidak dibangun dalam satu momen besar. Tetapi dalam obrolan-obrolan kecil yang dilakukan berulang kali.”
              </p>
            </div>

            {/* Guarantee Box */}
            <div className="bg-[#F8F5EC] p-4 rounded-2xl border border-[#E0D5BA] flex items-start gap-3.5">
              <ShieldCheck className="w-7 h-7 text-[#264634] shrink-0" />
              <div>
                <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1E3B29]">
                  100% Garansi Kebaikan & Kepuasan
                </h4>
                <p className="text-xs text-[#5D5545] mt-0.5 leading-relaxed">
                  Jika Anda merasa ebook ini tidak memberi manfaat untuk keluarga, hubungi admin untuk pengembalian dana tanpa syarat.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: 2 Official Order Channels */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Channel 1: Lynk.id Direct Checkout (Recommended) */}
            <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#264634] p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#264634] text-[#FBBF24] text-[10px] sm:text-xs font-extrabold uppercase px-4 py-1 rounded-bl-xl tracking-wider flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Paling Cepat & Otomatis</span>
              </div>

              <div className="mb-4 pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8A5D3B]">
                  Pilihan 1 — Akses Otomatis Langsung
                </span>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-[#1E3B29] mt-0.5">
                  Beli via Lynk.id
                </h3>
                <p className="text-xs sm:text-sm text-[#615B50] mt-1">
                  Pembayaran instan dengan konfirmasi otomatis. File eBook dan link bonus langsung dapat diunduh detik itu juga.
                </p>
              </div>

              {/* Payment Methods Badges */}
              <div className="bg-[#F8F5EC] p-3 rounded-xl border border-[#E3D8BE] text-xs text-[#5C5548] mb-5 space-y-1">
                <div className="font-semibold text-[#1E3B29] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>Mendukung Berbagai Metode Pembayaran:</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#6E6554]">
                  QRIS (Semua E-Wallet), GoPay, OVO, ShopeePay, DANA, serta Transfer Semua Bank (BCA, Mandiri, BSI, BRI, BNI).
                </p>
              </div>

              {/* Big Action Button for Lynk.id */}
              <a
                href={EBOOK_META.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLynkClick}
                id="btn-order-lynkid"
                className="w-full py-4 px-6 rounded-2xl bg-[#264634] hover:bg-[#1A3123] text-white font-heading font-black text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-[0.99] text-center"
              >
                <Sparkles className="w-5 h-5 text-[#FBBF24] shrink-0" />
                <span>Buka Checkout di Lynk.id (Rp 49.000)</span>
                <ExternalLink className="w-4 h-4 text-[#FBBF24] group-hover:translate-x-1 transition-transform shrink-0" />
              </a>

              <div className="mt-2.5 text-center">
                <span className="text-[11px] text-[#7A7160]">
                  URL: <span className="font-mono text-[#264634] font-semibold">{EBOOK_META.checkoutUrl}</span>
                </span>
              </div>
            </div>

            {/* Channel 2: WhatsApp Admin Order */}
            <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-8 shadow-md">
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                  Pilihan 2 — Pesan Manual / Konsultasi
                </span>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-[#1E3B29] mt-0.5">
                  Pesan via WhatsApp Admin
                </h3>
                <p className="text-xs sm:text-sm text-[#615B50] mt-1">
                  Pesan langsung dengan admin jika ingin transfer manual atau membutuhkan bantuan proses pembayaran.
                </p>
              </div>

              {/* Form Quick Fill for WhatsApp */}
              <form onSubmit={handleWhatsAppWithData} className="space-y-3.5 bg-[#FAF7EE] p-4 sm:p-5 rounded-2xl border border-[#E5DAC0]">
                <div className="text-xs font-bold text-[#1E3B29] flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-[#22C55E]" />
                  <span>Kirim Data Pesanan ke WhatsApp Admin:</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4338] mb-1">
                    Nama Lengkap Ayah / Bunda <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Ayah Fajar / Bunda Sarah"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-white border ${
                      formErrors.fullName ? 'border-red-500 ring-1 ring-red-400' : 'border-[#DDD2BA]'
                    } rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30`}
                  />
                  {formErrors.fullName && (
                    <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4338] mb-1">
                      No. WhatsApp Anda (Opsional)
                    </label>
                    <input
                      type="tel"
                      placeholder="081234567890"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DDD2BA] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4338] mb-1">
                      Nama Anak (Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Faris"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DDD2BA] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="btn-order-wa-form"
                  className="w-full py-3 px-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-heading font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Kirim Format Pesanan ke WhatsApp Admin</span>
                </button>
              </form>

              {/* Direct Link to WA Admin without filling form */}
              <div className="mt-3.5 text-center">
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  id="btn-order-wa-direct"
                  className="text-xs font-bold text-[#264634] hover:text-[#182C20] underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Atau Langsung Chat WA Admin di wa.me/6282174530840</span>
                </button>
              </div>
            </div>

            {/* Safe & Secure Guarantee Note */}
            <div className="text-center text-xs text-[#7A7160] flex items-center justify-center gap-2 pt-2">
              <Lock className="w-3.5 h-3.5 text-[#264634]" />
              <span>Privasi data terjaga 100% aman & transaksi resmi langsung terhubung ke admin</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
