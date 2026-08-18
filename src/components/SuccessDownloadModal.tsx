import React from 'react';
import { OrderData } from '../types';
import { EBOOK_META } from '../data/ebookData';
import { CheckCircle2, Download, MessageCircle, X, Sparkles, Heart, FileText, Gift } from 'lucide-react';

interface SuccessDownloadModalProps {
  order: OrderData | null;
  onClose: () => void;
}

export const SuccessDownloadModal: React.FC<SuccessDownloadModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-[#FFFDF9] rounded-3xl border-2 border-[#264634] shadow-2xl p-6 sm:p-8 overflow-hidden text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-[#7A7160] hover:bg-[#F2EBDA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto mb-4 border-2 border-[#86EFAC] shadow-xs">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-extrabold uppercase tracking-wide mb-2">
          Jazakumullahu Khairan!
        </span>

        <h3 className="font-heading font-black text-2xl text-[#1E3B29] leading-tight">
          Terima Kasih, {order.fullName || 'Ayah/Bunda'}!
        </h3>

        <p className="text-xs sm:text-sm text-[#5D5545] mt-2 leading-relaxed">
          Pesanan Anda untuk eBook <strong>"Obrolan Ayah dan Anak"</strong> telah berhasil didaftarkan. Semoga menjadi wasilah kebaikan dan kedekatan berkah untuk keluarga tercinta.
        </p>

        {/* Access Files List */}
        <div className="my-5 p-4 bg-[#FAF6EC] rounded-2xl border border-[#E4D9BD] text-left space-y-2.5 text-xs text-[#3E382E]">
          <div className="font-bold text-[#264634] flex items-center gap-1.5 border-b border-[#E8DEC7] pb-1.5">
            <FileText className="w-4 h-4 text-[#D97706]" />
            <span>Paket File Siap Download Anda:</span>
          </div>

          <div className="flex items-center justify-between py-1">
            <span>📖 eBook Utama (80+ Hal Full Color PDF)</span>
            <span className="text-[#15803D] font-bold">Siap</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span>📝 Lembar Jurnal Obrolan Harian</span>
            <span className="text-[#15803D] font-bold">Siap</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span>⭐ Checklist Adab & Amal Cilik</span>
            <span className="text-[#15803D] font-bold">Siap</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span>⏱️ Panduan 5 Menit Bedtime Talk</span>
            <span className="text-[#15803D] font-bold">Siap</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <a
            href={`https://wa.me/${EBOOK_META.whatsappAdmin}?text=Halo%20Admin,%20saya%20sudah%20mengisi%20form%20eBook%20Obrolan%20Ayah%20dan%20Anak%20atas%20nama%20${encodeURIComponent(
              order.fullName
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white text-xs sm:text-sm font-bold shadow transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#22C55E]" />
            <span>Konfirmasi Cepat via WhatsApp</span>
          </a>

          <button
            onClick={() => {
              alert('Terima kasih! File simulasi eBook telah disiapkan untuk Anda.');
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-[#F6F1E3] hover:bg-[#EAE2CD] text-[#3D372E] text-xs font-semibold border border-[#DDD2BA] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Simpan Bukti Pembelian</span>
          </button>
        </div>

        <p className="text-[11px] text-[#7A7160] mt-4 italic">
          “Obrolan kecil hari ini, bisa menjadi kenangan indah sepanjang hayat.”
        </p>

      </div>
    </div>
  );
};
