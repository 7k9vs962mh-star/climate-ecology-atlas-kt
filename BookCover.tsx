import React, { useState } from 'react';
import { ArrowRight, BookOpen, List } from 'lucide-react';
import { ALL_CHAPTERS, BOOK_METADATA } from '../data/bookIndex';

interface BookCoverProps {
  onStartReading: () => void;
  onOpenToc: () => void;
  onSelectChapter: (chapterId: string) => void;
}

export const BookCover: React.FC<BookCoverProps> = ({
  onStartReading,
  onOpenToc,
  onSelectChapter,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-8 py-10 lg:py-16">
      {/* Main Book Cover Split Frame */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#D8E4EE] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs">
        {/* Left: Academic Typography & Title */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526B84] tracking-wide">
              <span>Электрондық ғылыми-танымдық кітап</span>
              <span aria-hidden="true">·</span>
              <span>Экология мамандығы</span>
              <span aria-hidden="true">·</span>
              <span className="font-book-mono">2026</span>
            </div>

            <h1 className="font-book-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0F2942] leading-[1.18] text-balance">
              Климаттың экологияға әсерінің заманауи ерекшеліктері. Климаттың ғаламдық өзгерістерінің экологиялық салдары.
            </h1>

            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed max-w-2xl">
              {BOOK_METADATA.audience}. Басылымда атмосфералық парниктік баланс, криосфера деградациясы, мұхиттың қышқылдануы, биоалуантүрлілік дағдарысы, Қазақстан мен Орталық Азия экожүйелерінің осалдығы және бейімделу шешімдері халықаралық ғылыми деректер негізінде жүйелі талданады.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartReading}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1B3B5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Кітапты оқуды бастау</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenToc}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#EEF4F9] text-[#0F2942] text-sm font-semibold hover:bg-[#DCE9F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <List className="w-4 h-4" />
                <span>Толық мазмұнды ашу</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5EEF5] space-y-2">
            <div className="text-xs font-semibold text-[#15803D]">
              Ғылыми дереккөздер базасы
            </div>
            <p className="text-xs text-[#526B84] leading-relaxed">
              {BOOK_METADATA.dataSourcesNote}. Барлық статистикалық көрсеткіштер, температуралық ауытқулар және сценарийлік болжамдар халықаралық рецензияланған есептерге сүйенеді.
            </p>
          </div>
        </div>

        {/* Right: Cover Artwork */}
        <div className="lg:col-span-5 flex items-stretch">
          <div className="w-full rounded-xl overflow-hidden border border-[#D8E4EE] bg-[#0F2942] relative min-h-[380px] lg:h-full">
            {!imgError ? (
              <img
                src={BOOK_METADATA.coverImage}
                alt="Жер планетасының атмосферасы, мұхит ағыстары, орман белдеулері және полярлық мұз қалқандары бейнеленген кітап мұқабасы"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0F2942] via-[#0284C7] to-[#14532D] flex items-center justify-center p-8 text-white text-center">
                <div className="font-book-serif text-2xl font-bold">Климат және Экология</div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#091A2B]/85 via-[#091A2B]/20 to-transparent flex flex-col justify-end p-6 text-white">
              <div className="text-[11px] font-book-mono tracking-widest uppercase text-[#BAE6FD]">
                Академиялық монография · I басылым
              </div>
              <div className="font-book-serif text-xl font-semibold mt-1 leading-snug">
                Жаһандық климаттық өзгерістер және биосфера тұрақтылығы
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Key Metrics Strip */}
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-5">
          <div className="text-xs text-[#526B84]">Құрылымдық бөлімдер</div>
          <div className="font-book-mono text-2xl font-bold text-[#0F2942] mt-1">12 бөлім</div>
          <div className="text-xs text-[#334E68] mt-1">10 негізгі тарау, қорытынды және дереккөздер</div>
        </div>
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-5">
          <div className="text-xs text-[#526B84]">Интерактивті модельдер</div>
          <div className="font-book-mono text-2xl font-bold text-[#0284C7] mt-1">9 визуал</div>
          <div className="text-xs text-[#334E68] mt-1">SSP графиктері, альбедо симуляторы, әлем картасы</div>
        </div>
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-5">
          <div className="text-xs text-[#526B84]">Терминологиялық база</div>
          <div className="font-book-mono text-2xl font-bold text-[#15803D] mt-1">24 термин</div>
          <div className="text-xs text-[#334E68] mt-1">Мәтін ішіндегі жылдам ғылыми анықтамалар</div>
        </div>
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-5">
          <div className="text-xs text-[#526B84]">Аймақтық фокус</div>
          <div className="font-book-mono text-2xl font-bold text-[#0F2942] mt-1">Қазақстан</div>
          <div className="text-xs text-[#334E68] mt-1">Тянь-Шань, Арал, Балқаш, Каспий және дала биомы</div>
        </div>
      </section>

      {/* Quick Chapter Preview */}
      <section className="mt-10 bg-white border border-[#D8E4EE] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E5EEF5]">
          <h2 className="font-book-serif text-2xl font-bold text-[#0F2942]">
            Кітап тарауларына жылдам өту
          </h2>
          <button
            type="button"
            onClick={onOpenToc}
            className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
          >
            Толық мазмұнды көру →
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_CHAPTERS.slice(0, 6).map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className="text-left p-4 rounded-xl border border-[#E5EEF5] bg-[#F8FAFC] hover:border-[#0284C7] hover:bg-white transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-book-mono text-[#0284C7] font-semibold">
                  {ch.numberLabel} · {ch.readingMinutes} мин
                </div>
                <div className="font-book-serif text-base font-semibold text-[#0F2942] mt-1 leading-snug">
                  {ch.title}
                </div>
              </div>
              <div className="text-xs text-[#526B84] mt-3 line-clamp-2">{ch.subtitle}</div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
