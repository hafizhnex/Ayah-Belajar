import React, { useState } from 'react';
import { EBOOK_SERIES_DATA } from '../data/ebookData';
import { BookOpen, Search, Sparkles, Heart, Compass, CheckCircle2 } from 'lucide-react';

interface TableOfContentsProps {
  onOpenSample: () => void;
  onScrollToCheckout: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ onOpenSample, onScrollToCheckout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Filter questions
  const filteredSeries = EBOOK_SERIES_DATA.map((series) => {
    const matchesCategory = activeCategoryFilter === 'all' || series.id === activeCategoryFilter;
    const filteredItems = series.items.filter((item) => {
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.contextHint.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryTitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    return {
      ...series,
      items: filteredItems,
    };
  }).filter((series) => series.items.length > 0);

  return (
    <section id="isi-buku" className="py-16 sm:py-24 bg-[#FBF9F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7EFE9] text-[#264634] text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#D97706]" />
            <span>Daftar Isi Lengkap (80+ Halaman)</span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[#1E3B29] tracking-tight">
            33 Topik Obrolan Ringan, Mendalam, & Penuh Nilai Kehidupan
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#615B50]">
            Disusun bertahap dari menanamkan tauhid & kekaguman pada Allah, menumbuhkan cinta Rasul & keluarga, hingga membentuk adab serta kestabilan emosi anak.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#FFFDF9] p-4 sm:p-5 rounded-2xl border border-[#E3D9C3] shadow-xs max-w-4xl mx-auto mb-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#8C8370] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari topik (cth: awan, takut, shalat)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#F6F1E3] border border-[#DDD3BC] rounded-xl text-xs sm:text-sm text-[#2C2B29] focus:outline-none focus:ring-2 focus:ring-[#264634]/30"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto justify-center">
              <button
                onClick={() => setActiveCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategoryFilter === 'all'
                    ? 'bg-[#264634] text-white shadow-xs'
                    : 'bg-[#F4EFE3] text-[#554F44] hover:bg-[#E7DFC8]'
                }`}
              >
                Semua Seri (33)
              </button>
              <button
                onClick={() => setActiveCategoryFilter('mengenal-allah')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategoryFilter === 'mengenal-allah'
                    ? 'bg-[#264634] text-white shadow-xs'
                    : 'bg-[#F4EFE3] text-[#554F44] hover:bg-[#E7DFC8]'
                }`}
              >
                Seri 1 (Tauhid)
              </button>
              <button
                onClick={() => setActiveCategoryFilter('cinta-rasulullah')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategoryFilter === 'cinta-rasulullah'
                    ? 'bg-[#264634] text-white shadow-xs'
                    : 'bg-[#F4EFE3] text-[#554F44] hover:bg-[#E7DFC8]'
                }`}
              >
                Seri 2 (Cinta Nabi)
              </button>
              <button
                onClick={() => setActiveCategoryFilter('adab-perasaan')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategoryFilter === 'adab-perasaan'
                    ? 'bg-[#264634] text-white shadow-xs'
                    : 'bg-[#F4EFE3] text-[#554F44] hover:bg-[#E7DFC8]'
                }`}
              >
                Seri 3 (Adab & Emosi)
              </button>
            </div>

          </div>
        </div>

        {/* Series Accordion / Cards List */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {filteredSeries.map((series) => (
            <div
              key={series.id}
              className="bg-[#FFFDF9] rounded-3xl border border-[#E3D9C3] overflow-hidden shadow-xs"
            >
              {/* Series Header Banner */}
              <div className="bg-[#F6F1E3] border-b border-[#E3D9C3] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#264634] text-[#E7E2D6] flex items-center justify-center font-bold text-lg shadow-xs shrink-0">
                    {series.id === 'mengenal-allah' ? '01' : series.id === 'cinta-rasulullah' ? '02' : '03'}
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#1E3B29]">
                      {series.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5E43] font-medium">
                      {series.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-[#E5DCBE] text-[#4E442F] text-xs font-bold uppercase tracking-wider shrink-0">
                  {series.items.length} Topik Percakapan
                </div>
              </div>

              {/* Series Description */}
              <div className="px-6 py-3.5 bg-[#FAF7EE] border-b border-[#EBE3D0] text-xs text-[#5D5545] italic">
                💡 {series.description}
              </div>

              {/* Questions List */}
              <div className="divide-y divide-[#EFE7D5] p-2 sm:p-4">
                {series.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 sm:p-4 hover:bg-[#FBF9F4] rounded-xl transition-colors group flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-7 h-7 rounded-full bg-[#264634] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                        {item.id}
                      </div>
                      <div>
                        <p className="font-heading font-bold text-sm sm:text-base text-[#2C2B29] leading-snug group-hover:text-[#1E3B29] transition-colors">
                          {item.question}
                        </p>
                        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#786E5B] flex-wrap">
                          <span className="flex items-center gap-1 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                            {item.idealMoment}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#F2EBDA] text-[#6B5E43] text-[11px] font-mono font-bold">
                        Hal. {item.page}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}

          {filteredSeries.length === 0 && (
            <div className="text-center py-12 bg-[#FFFDF9] rounded-2xl border border-dashed border-[#D5C9AE]">
              <p className="text-sm text-[#786F5C]">
                Tidak menemukan pertanyaan dengan kata kunci "<strong>{searchQuery}</strong>".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategoryFilter('all');
                }}
                className="mt-3 px-4 py-1.5 text-xs font-bold text-[#264634] bg-[#E7EFE9] rounded-lg cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>

        {/* CTA underneath Table of Contents */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#FFFDF9] p-4 sm:p-6 rounded-2xl border-2 border-[#D5CAAF] shadow-sm max-w-2xl mx-auto">
            <div className="text-left space-y-0.5">
              <h4 className="font-heading font-bold text-base text-[#1E3B29]">
                Ingin melihat langsung bagaimana isi layout bukunya?
              </h4>
              <p className="text-xs text-[#6B614E]">
                Buka modal cuplikan gratis dan lihat halaman Kata Pengantar serta contoh halaman isi.
              </p>
            </div>
            <button
              onClick={onOpenSample}
              className="px-5 py-2.5 rounded-xl bg-[#264634] hover:bg-[#1A3123] text-white text-xs font-bold shrink-0 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#D97706]" />
              <span>Buka Contoh Halaman</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
