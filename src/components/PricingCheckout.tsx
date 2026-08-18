import React, { useState } from 'react';
import { PRICING_PLANS, EBOOK_META } from '../data/ebookData';
import { OrderData } from '../types';
import confetti from 'canvas-confetti';
import { CheckCircle2, ShieldCheck, Download, Sparkles, MessageCircle, Lock, Gift, QrCode, CreditCard, ArrowRight, HeartHandshake } from 'lucide-react';

interface PricingCheckoutProps {
  onSuccessOrder: (order: OrderData) => void;
}

export const PricingCheckout: React.FC<PricingCheckoutProps> = ({ onSuccessOrder }) => {
  const plan = PRICING_PLANS[0];

  const [formData, setFormData] = useState<OrderData>({
    fullName: '',
    whatsapp: '',
    email: '',
    childName: '',
    childAge: '',
    planId: plan.id,
    paymentMethod: 'qris',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = 'Nama lengkap wajib diisi';
    if (!formData.whatsapp.trim()) {
      errors.whatsapp = 'Nomor WhatsApp wajib diisi untuk kirim link eBook';
    } else if (formData.whatsapp.length < 8) {
      errors.whatsapp = 'Nomor WhatsApp tidak valid';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#264634', '#D97706', '#8A5D3B', '#15803D'],
      });
    } catch {
      // Fallback
    }

    // Build WhatsApp message format
    const paymentLabel =
      formData.paymentMethod === 'qris'
        ? 'QRIS (BCA/Mandiri/GoPay/OVO/ShopeePay)'
        : formData.paymentMethod === 'bsi'
        ? 'Bank Syariah Indonesia (BSI)'
        : formData.paymentMethod === 'bca'
        ? 'Bank BCA'
        : 'Bank Mandiri';

    const textMsg = `*Halo Admin / Kak Elhafizh Nasution!* %0A%0ASaya ingin memesan eBook *Obrolan Ayah dan Anak* dengan Promo Launching:%0A%0A*Detail Pesanan:*%0A- Nama: ${encodeURIComponent(
      formData.fullName
    )}%0A- WhatsApp: ${encodeURIComponent(formData.whatsapp)}%0A- Email: ${encodeURIComponent(
      formData.email || '-'
    )}%0A- Nama Anak: ${encodeURIComponent(
      formData.childName || '-'
    )} (Usia: ${encodeURIComponent(formData.childAge || '-')})%0A- Paket: ${encodeURIComponent(
      plan.name
    )} (Rp 49.000)%0A- Metode Bayar: ${encodeURIComponent(
      paymentLabel
    )}%0A%0AMohon info nomor rekening / QRIS dan link akses eBook-nya. Terima kasih banyak! 🙏`;

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccessOrder(formData);
      window.open(`https://wa.me/${EBOOK_META.whatsappAdmin}?text=${textMsg}`, '_blank');
    }, 600);
  };

  const handleInstantDownloadSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#264634', '#D97706', '#8A5D3B', '#15803D'],
      });
    } catch {}

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccessOrder(formData);
    }, 500);
  };

  return (
    <section id="checkout" className="py-16 sm:py-24 bg-[#FBF9F4] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#264634] text-white text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Investasi Terbaik Untuk Keluarga</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Ambil Paket Promo Peluncuran Hari Ini
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#615B50]">
            Hanya seharga <span className="font-bold text-[#264634]">Rp 49.000</span> (setara secangkir kopi), untuk bekal kedekatan batin dan tauhid buah hati Anda seumur hidup.
          </p>
        </div>

        {/* 2-Column Pricing & Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Package Summary & What You Get */}
          <div className="lg:col-span-6 bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-8 shadow-md">
            
            {/* Package Badge */}
            <div className="flex items-center justify-between gap-4 border-b border-[#EAE1CC] pb-4 mb-6">
              <div className="flex items-center gap-3">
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
                    Edisi Spesial Lengkap
                  </span>
                  <h3 className="font-heading font-black text-xl sm:text-2xl text-[#1E3B29] mt-1">
                    {plan.name}
                  </h3>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs text-[#8C8474] line-through font-semibold block">
                  Rp {plan.originalPrice.toLocaleString('id-ID')}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#1E3B29]">
                  Rp {plan.promoPrice.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#7A6E55] mb-2">
                Yang Anda Dapatkan Hari Ini:
              </div>

              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#3D372E]">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span className={i >= 4 ? 'font-semibold text-[#8A5D3B]' : ''}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Guarantee Box */}
            <div className="mt-8 pt-6 border-t border-[#EAE1CC] bg-[#F8F5EC] p-4 rounded-2xl border border-[#E0D5BA] flex items-start gap-3.5">
              <ShieldCheck className="w-8 h-8 text-[#264634] shrink-0" />
              <div>
                <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1E3B29]">
                  100% Garansi Kebaikan & Kepuasan
                </h4>
                <p className="text-xs text-[#5D5545] mt-0.5 leading-relaxed">
                  Jika dalam 30 hari Anda merasa buku ini tidak memberi inspirasi untuk keluarga Anda, hubungi admin untuk pengembalian dana penuh tanpa ribet.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Checkout / Order Form */}
          <div className="lg:col-span-6 bg-[#FFFDF9] rounded-3xl border-2 border-[#264634] p-6 sm:p-8 shadow-xl relative">
            
            {/* Header Form */}
            <div className="text-center mb-6 border-b border-[#EAE1CC] pb-4">
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D97706] uppercase tracking-wider mb-1">
                <Lock className="w-3 h-3" />
                <span>Formulir Pemesanan Cepat & Aman</span>
              </div>
              <h3 className="font-heading font-black text-xl text-[#1E3B29]">
                Isi Data Pengiriman Link eBook
              </h3>
              <p className="text-xs text-[#6E6554] mt-0.5">
                Link download PDF & 3 bonus akan langsung dikirimkan ke WhatsApp Anda.
              </p>
            </div>

            <form className="space-y-4">
              
              {/* Nama Lengkap */}
              <div>
                <label className="block text-xs font-bold text-[#3D372E] mb-1">
                  Nama Lengkap Ayah / Bunda <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Ayah Fajar / Bunda Sarah"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-[#F6F1E3] border ${
                    formErrors.fullName ? 'border-red-500 ring-1 ring-red-400' : 'border-[#DDD2BA]'
                  } rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30`}
                />
                {formErrors.fullName && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label className="block text-xs font-bold text-[#3D372E] mb-1">
                  Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Contoh: 081234567890"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-[#F6F1E3] border ${
                    formErrors.whatsapp ? 'border-red-500 ring-1 ring-red-400' : 'border-[#DDD2BA]'
                  } rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30`}
                />
                <p className="text-[10px] text-[#7A7160] mt-0.5">
                  File eBook PDF resolusi tinggi akan dikirimkan otomatis ke WhatsApp ini.
                </p>
                {formErrors.whatsapp && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.whatsapp}</p>
                )}
              </div>

              {/* Email (Opsional) */}
              <div>
                <label className="block text-xs font-bold text-[#3D372E] mb-1">
                  Alamat Email (Opsional untuk backup file)
                </label>
                <input
                  type="email"
                  placeholder="emailanda@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F6F1E3] border border-[#DDD2BA] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
                />
              </div>

              {/* Nama & Usia Anak (Opsional) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3D372E] mb-1">
                    Nama Anak (Panggilan)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Faris / Zahra"
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F6F1E3] border border-[#DDD2BA] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3D372E] mb-1">
                    Usia Anak
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 5 tahun"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F6F1E3] border border-[#DDD2BA] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
                  />
                </div>
              </div>

              {/* Pilihan Metode Bayar */}
              <div>
                <label className="block text-xs font-bold text-[#3D372E] mb-1.5">
                  Pilihan Cara Pembayaran:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'qris' })}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'qris'
                        ? 'border-[#264634] bg-[#E7EFE9] text-[#264634] font-bold ring-1 ring-[#264634]'
                        : 'border-[#DDD2BA] bg-[#F6F1E3] text-[#554F44]'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-[#D97706]" />
                    <span className="text-xs">QRIS / E-Wallet</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'bsi' })}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'bsi'
                        ? 'border-[#264634] bg-[#E7EFE9] text-[#264634] font-bold ring-1 ring-[#264634]'
                        : 'border-[#DDD2BA] bg-[#F6F1E3] text-[#554F44]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#264634]" />
                    <span className="text-xs">Bank Syariah (BSI)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'bca' })}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'bca'
                        ? 'border-[#264634] bg-[#E7EFE9] text-[#264634] font-bold ring-1 ring-[#264634]'
                        : 'border-[#DDD2BA] bg-[#F6F1E3] text-[#554F44]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#264634]" />
                    <span className="text-xs">Transfer BCA</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'mandiri' })}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'mandiri'
                        ? 'border-[#264634] bg-[#E7EFE9] text-[#264634] font-bold ring-1 ring-[#264634]'
                        : 'border-[#DDD2BA] bg-[#F6F1E3] text-[#554F44]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#264634]" />
                    <span className="text-xs">Transfer Mandiri</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 space-y-2.5">
                <button
                  type="button"
                  id="btn-checkout-wa"
                  onClick={handleWhatsAppCheckout}
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white font-heading font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer group active:scale-[0.99]"
                >
                  <MessageCircle className="w-5 h-5 text-[#22C55E]" />
                  <span>Kirim Pesanan via WhatsApp Otomatis (Rp 49.000)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  id="btn-checkout-instant-access"
                  onClick={handleInstantDownloadSim}
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#E7EFE9] hover:bg-[#D9E6DC] text-[#264634] text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#264634]/20"
                >
                  <Download className="w-4 h-4 text-[#D97706]" />
                  <span>Atau Buka Akses Download Langsung Disini</span>
                </button>
              </div>

              {/* Security note */}
              <div className="pt-2 text-center text-[11px] text-[#7A7160] flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#264634]" />
                <span>Privasi Data Anda Terjaga 100% Aman & Terenkripsi</span>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
