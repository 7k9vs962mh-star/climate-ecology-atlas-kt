import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/bookIndex';

interface TableOfContentsProps {
  completedChapterIds: string[];
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  onOpenBibliography: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  completedChapterIds,
  activeChapterId,
  onSelectChapter,
  onOpenBibliography,
}) => {
  const totalMinutes = ALL_CHAPTERS.reduce((acc, c) => acc + c.readingMinutes, 0);

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-8 py-10 lg:py-14">
      <div className="bg-white border border-[#D8E4EE] rounded-2xl p-6 sm:p-10">
        <div className="pb-6 border-b border-[#E5EEF5] flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              Электрондық кітап құрылымы
            </div>
            <h1 className="font-book-serif text-3xl sm:text-4xl font-bold text-[#0F2942] mt-1">
              Мазмұны
            </h1>
            <p className="text-sm text-[#486581] mt-2 max-w-2xl">
              Әр тарау жеке кітап беті ретінде ашылады. Оқылған бөлімдер белгіленіп отырады; кез келген бөлімге тікелей өтуге болады.
            </p>
          </div>
          <div className="text-xs text-[#526B84] font-book-mono">
            <span>12 бөлім</span>
            <span className="mx-2">·</span>
            <span>~{totalMinutes} мин оқу</span>
            <span className="mx-2">·</span>
            <span>Оқылды: {completedChapterIds.length}/{ALL_CHAPTERS.length}</span>
          </div>
        </div>

        <div className="divide-y divide-[#E5EEF5] mt-2">
          {ALL_CHAPTERS.map((ch) => {
            const isRead = completedChapterIds.includes(ch.id);
            const isCurrent = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className={`w-full text-left py-5 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-[#F4F8FC] ${
                  isCurrent ? 'bg-[#F2F7FB]' : ''
                }`}
              >
                <div className="flex items-start gap-4 max-w-3xl">
                  <div className="font-book-mono text-sm font-semibold text-[#0284C7] w-24 shrink-0 pt-0.5">
                    {ch.numberLabel}
                  </div>
                  <div>
                    <div className="font-book-serif text-lg font-semibold text-[#0F2942] leading-snug">
                      {ch.title}
                    </div>
                    <div className="text-xs text-[#486581] mt-1 leading-relaxed">
                      {ch.subtitle}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#526B84] mt-2 font-book-mono">
                      <span>{ch.sections.length} бөлімше</span>
                      <span>·</span>
                      <span>{ch.readingMinutes} мин</span>
                      {ch.interactiveFigure && (
                        <>
                          <span>·</span>
                          <span className="text-[#15803D] font-medium">Интерактивті модель</span>
                        </>
                      )}
                      {ch.dataTable && (
                        <>
                          <span>·</span>
                          <span>Кесте</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                  {isRead && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D]">
                      <CheckCircle2 className="w-4 h-4" />
                      Оқылды
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942]">
                    Ашу
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}

          {/* Item 12: Bibliography */}
          <button
            type="button"
            onClick={onOpenBibliography}
            className="w-full text-left py-5 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-[#F4F8FC]"
          >
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="font-book-mono text-sm font-semibold text-[#0284C7] w-24 shrink-0 pt-0.5">
                12-бөлім
              </div>
              <div>
                <div className="font-book-serif text-lg font-semibold text-[#0F2942] leading-snug">
                  Пайдаланылған ғылыми дереккөздер
                </div>
                <div className="text-xs text-[#486581] mt-1 leading-relaxed">
                  IPCC AR6, WMO, NASA, NOAA, UNEP және Қазақстанның климаттық-гляциологиялық зерттеулерінің библиографиялық тізімі.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-[#0F2942] shrink-0 self-end md:self-center">
              Ашу
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </main>
  );
};
