import React, { useState } from 'react';
import { EBOOK_SERIES_DATA } from '../data/ebookData';
import { QuestionItem } from '../types';
import { Sparkles, RefreshCw, Heart, MessageSquare, Lightbulb, Clock, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

export const InteractiveObrolanCard: React.FC = () => {
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('mengenal-allah');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [showParentTips, setShowParentTips] = useState<boolean>(true);

  // Get current active series
  const currentSeries = EBOOK_SERIES_DATA.find((s) => s.id === selectedSeriesId) || EBOOK_SERIES_DATA[0];
  const currentQuestion: QuestionItem = currentSeries.items[activeQuestionIndex] || currentSeries.items[0];

  const handleNext = () => {
    setActiveQuestionIndex((prev) => (prev + 1) % currentSeries.items.length);
  };

  const handlePrev = () => {
    setActiveQuestionIndex((prev) => (prev - 1 + currentSeries.items.length) % currentSeries.items.length);
  };

  const handleRandom = () => {
    const randomIndex = Math.floor(Math.random() * currentSeries.items.length);
    setActiveQuestionIndex(randomIndex);
  };

  return (
    <section id="coba-obrolan" className="py-16 sm:py-24 bg-[#F5EFEB] border-y border-[#E6DFC9] relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute -top-12 left-10 w-48 h-48 bg-[#DDE9E0]/50 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-60 h-60 bg-[#EFE3CF]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#264634] text-white text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Simulasi Interaktif</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            Coba Tanyakan Satu Obrolan Ini ke Anak Malam Ini
          </h2>

          <p className="mt-2.5 text-xs sm:text-sm text-[#615B50]">
            Pilih seri di bawah, lalu lihat bagaimana satu pertanyaan sederhana bisa memicu senyum, rasa kagum, dan obrolan berkesan seumur hidup.
          </p>
        </div>

        {/* Series Selector Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-8">
          {EBOOK_SERIES_DATA.map((series) => {
            const isActive = series.id === selectedSeriesId;
            return (
              <button
                key={series.id}
                onClick={() => {
                  setSelectedSeriesId(series.id);
                  setActiveQuestionIndex(0);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#264634] text-white shadow-md scale-102'
                    : 'bg-[#FFFDF9] text-[#554F44] border border-[#DDD3BE] hover:bg-[#EAE2CE]'
                }`}
              >
                <span>{series.title.split(':')[1] || series.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${isActive ? 'bg-[#3D634C] text-[#E0EBE2]' : 'bg-[#EFE7D5] text-[#695F4B]'}`}>
                  {series.questionsCount} Pertanyaan
                </span>
              </button>
            );
          })}
        </div>

        {/* The Interactive Flashcard / Obrolan Card */}
        <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#D5CAAF] p-6 sm:p-10 shadow-xl relative overflow-hidden">
          
          {/* Top Tape Style Note */}
          <div className="absolute top-0 right-10 bg-[#EDE5D0] border-b border-x border-[#D0C2A0] px-4 py-1.5 rounded-b-md text-[11px] font-bold text-[#5B503A] flex items-center gap-1 shadow-xs">
            <span>Obrolan #{currentQuestion.id} dari 33</span>
            <span className="text-[#D97706]">★</span>
          </div>

          <div className="pt-2">
            {/* Category and Page marker */}
            <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-semibold text-[#6E6451] mb-4">
              <span className="px-3 py-1 bg-[#F4EFE3] rounded-lg border border-[#E2D6BD] text-[#264634]">
                {currentQuestion.categoryTitle}
              </span>
              <span className="text-[11px] italic font-serif-quote">
                Halaman {currentQuestion.page} di eBook
              </span>
            </div>

            {/* Question Text in Prominent Display Styling */}
            <div className="my-6 bg-[#FBF9F4] rounded-2xl p-6 sm:p-8 border border-[#E8DEC7] relative">
              <div className="absolute -top-3 left-6 bg-[#264634] text-white text-[11px] font-bold px-3 py-0.5 rounded-full flex items-center gap-1">
                <MessageSquare className="w-3 h-3 text-[#D97706]" />
                <span>Pertanyaan Ayah ke Anak:</span>
              </div>
              <p className="font-heading font-black text-xl sm:text-2xl md:text-3xl text-[#1E3B29] leading-snug mt-1">
                “{currentQuestion.question}”
              </p>
            </div>

            {/* Moment and Context Hint */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3 bg-[#F8F5EC] p-3.5 rounded-xl border border-[#E3D9C3]">
                <Clock className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#7A6E55]">
                    Momen Ideal Bertanya:
                  </div>
                  <div className="text-xs font-medium text-[#2C2B29] mt-0.5">
                    {currentQuestion.idealMoment}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#F8F5EC] p-3.5 rounded-xl border border-[#E3D9C3]">
                <Heart className="w-5 h-5 text-[#264634] shrink-0 mt-0.5 fill-[#264634]/20" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#7A6E55]">
                    Konteks Suasana:
                  </div>
                  <div className="text-xs font-medium text-[#2C2B29] mt-0.5">
                    {currentQuestion.contextHint}
                  </div>
                </div>
              </div>
            </div>

            {/* Parent Guide / Insight Toggle */}
            <div className="bg-[#EAF1EC] border border-[#C5D8CB] rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E3B29]">
                  <Lightbulb className="w-4 h-4 text-[#D97706]" />
                  <span>Bocoran Tips Respon & Bimbingan Lembut untuk Ayah:</span>
                </div>
                <button
                  onClick={() => setShowParentTips(!showParentTips)}
                  className="text-[11px] text-[#264634] font-semibold underline cursor-pointer hover:text-[#13281B]"
                >
                  {showParentTips ? 'Sembunyikan' : 'Tampilkan Tips'}
                </button>
              </div>

              {showParentTips && (
                <p className="text-xs sm:text-sm text-[#384A3E] leading-relaxed animate-in fade-in duration-200">
                  {currentQuestion.parentTips}
                </p>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 pt-6 border-t border-[#EAE2CD] flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="px-3.5 py-2 rounded-xl bg-[#F4EFE3] hover:bg-[#E7DEC7] text-[#264634] text-xs font-bold border border-[#DDD0B5] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>

                <button
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-[#264634] hover:bg-[#1E3B29] text-white text-xs font-bold transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                >
                  Pertanyaan Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleRandom}
                  className="px-3.5 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F2EBDA] text-[#635740] text-xs font-semibold border border-[#D5C9AE] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#D97706]" />
                  Acak Pertanyaan Lain
                </button>

                <div className="text-xs text-[#7A7160] font-medium hidden md:block">
                  ({activeQuestionIndex + 1} / {currentSeries.items.length})
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Bottom prompt for reader */}
        <div className="mt-6 text-center text-xs sm:text-sm text-[#6B6455] flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#264634]" />
          <span>Semua 33 obrolan disajikan dalam layout visual indah & siap dibaca di smartphone Anda.</span>
        </div>

      </div>
    </section>
  );
};
