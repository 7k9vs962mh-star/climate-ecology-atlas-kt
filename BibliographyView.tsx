import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { BIBLIOGRAPHY_ENTRIES } from '../data/bookIndex';

interface BibliographyViewProps {
  onBackToConclusion: () => void;
  onOpenToc: () => void;
}

export const BibliographyView: React.FC<BibliographyViewProps> = ({
  onBackToConclusion,
  onOpenToc,
}) => {
  const categories = [
    'Халықаралық ғылыми баяндамалар',
    'Ғарыштық және климаттық мониторинг',
    'Орталық Азия және Қазақстан деректері',
  ] as const;

  return (
    <main className="max-w-[1040px] mx-auto px-4 sm:px-8 py-10 lg:py-14">
      <article className="bg-white border border-[#D8E4EE] rounded-2xl p-6 sm:p-10 lg:p-12">
        <div className="pb-6 border-b border-[#E5EEF5]">
          <div className="text-xs font-book-mono font-semibold text-[#0284C7]">
            12-бөлім · Библиография
          </div>
          <h1 className="font-book-serif text-3xl sm:text-4xl font-bold text-[#0F2942] mt-2 text-balance">
            Пайдаланылған ғылыми дереккөздер
          </h1>
          <p className="text-sm text-[#486581] mt-3 leading-relaxed max-w-2xl">
            Бұл электрондық кітапта келтірілген барлық климаттық трендтер, парниктік газдар концентрациясы, криосфера масса теңгерімі және экожүйелік тәуекел бағалаулары төмендегі ресми халықаралық және отандық ғылыми басылымдарға негізделген.
          </p>
        </div>

        <div className="mt-8 space-y-10">
          {categories.map((cat) => {
            const items = BIBLIOGRAPHY_ENTRIES.filter((entry) => entry.category === cat);
            return (
              <section key={cat} className="space-y-4">
                <h2 className="font-book-serif text-xl font-bold text-[#0F2942] pb-2 border-b border-[#E5EEF5]">
                  {cat}
                </h2>
                <ol className="space-y-4">
                  {items.map((item, idx) => (
                    <li
                      key={item.id}
                      className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E5EEF5] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-[#15803D]">
                          [{idx + 1}] {item.organization} · {item.year}
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-book-mono text-[#0284C7] hover:underline"
                        >
                          <span>Дереккөз сайты</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <h3 className="font-book-serif text-base font-semibold text-[#0F2942]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#486581] leading-relaxed">{item.details}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        {/* Bottom Pagination */}
        <div className="mt-12 pt-6 border-t border-[#E5EEF5] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToConclusion}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D8E4EE] bg-white text-sm font-semibold text-[#0F2942] hover:bg-[#F2F7FB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Алдыңғы бет: Қорытынды</span>
          </button>

          <button
            type="button"
            onClick={onOpenToc}
            className="px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1B3B5C] transition-colors cursor-pointer"
          >
            Мазмұнына оралу
          </button>
        </div>
      </article>
    </main>
  );
};
