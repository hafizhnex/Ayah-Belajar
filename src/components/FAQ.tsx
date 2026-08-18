import React, { useState } from 'react';
import { FAQS_DATA } from '../data/ebookData';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F5EFEB] border-t border-[#E6DEC9] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Tanya Jawab</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>

          <p className="mt-3 text-sm text-[#615B50]">
            Punya pertanyaan sebelum memesan? Temukan jawabannya di bawah ini.
          </p>
        </div>

        {/* Accordion FAQ items */}
        <div className="space-y-3.5">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#FFFDF9] rounded-2xl border border-[#E2D6BC] shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading font-bold text-sm sm:text-base text-[#1E3B29] leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#F4EFE3] flex items-center justify-center text-[#264634] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#264634] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#554E41] leading-relaxed border-t border-[#F0E8D7] animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 text-center bg-[#FFFDF9] p-6 rounded-2xl border border-[#E2D6BC]">
          <p className="text-xs sm:text-sm text-[#5C5446]">
            Masih ada pertanyaan yang belum terjawab? Admin kami siap membantu Anda dengan ramah.
          </p>
          <a
            href="https://wa.me/6282174530840?text=Halo%20Admin,%20saya%20mau%20tanya-tanya%20seputar%20eBook%20Obrolan%20Ayah%20dan%20Anak"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#264634] hover:text-[#182F22] underline underline-offset-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            Chat WhatsApp dengan Admin &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
