import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS } from '../data/bookIndex';
import { SCIENTIFIC_GLOSSARY } from '../data/glossary';
import { BookChapter, ScientificTerm } from '../types/book';
import { InteractiveVisualRenderer } from './InteractiveVisuals';

interface ChapterViewProps {
  chapter: BookChapter;
  completedChapterIds: string[];
  fontSize: 'sm' | 'md' | 'lg';
  onChangeFontSize: (size: 'sm' | 'md' | 'lg') => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenBibliography: () => void;
  onOpenCover: () => void;
  onToggleComplete: (chapterId: string) => void;
  onOpenGlossaryWithTerm: (termId: string) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  completedChapterIds,
  fontSize,
  onChangeFontSize,
  onSelectChapter,
  onOpenBibliography,
  onOpenCover,
  onToggleComplete,
  onOpenGlossaryWithTerm,
}) => {
  const [activeInlineTerm, setActiveInlineTerm] = useState<ScientificTerm | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [imgError, setImgError] = useState(false);

  // Reset per-chapter transient state when chapter changes
  useEffect(() => {
    setActiveInlineTerm(null);
    setSelectedAnswers({});
    setImgError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.id]);

  const currentIdx = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIdx > 0 ? ALL_CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[currentIdx + 1] : null;
  const isCompleted = completedChapterIds.includes(chapter.id);

  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-[16px] leading-[1.75]'
      : fontSize === 'lg'
      ? 'text-[19px] leading-[1.82]'
      : 'text-[17.5px] leading-[1.78]';

  // Parses [[termId|label]] syntax in prose paragraphs into interactive term buttons
  const renderRichParagraph = (text: string) => {
    const regex = /\[\[([a-z0-9_]+)\|([^\]]+)\]\]/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const termId = match[1];
      const displayLabel = match[2];
      const termObj = SCIENTIFIC_GLOSSARY[termId];

      if (termObj) {
        parts.push(
          <button
            key={`${termId}-${match.index}`}
            type="button"
            onClick={() => setActiveInlineTerm(termObj)}
            title="Ғылыми анықтамасын көру"
            className="inline text-[#0284C7] font-medium underline decoration-[#0284C7]/50 decoration-dotted underline-offset-4 hover:decoration-solid hover:text-[#0F2942] transition-colors cursor-pointer"
          >
            {displayLabel}
          </button>
        );
      } else {
        parts.push(displayLabel);
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: Book Navigation & Reading Controls */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
          {/* Font Size & Chapter Progress Card */}
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0F2942]">Оқу қаріп өлшемі</span>
              <div className="flex items-center gap-1 p-0.5 bg-[#EEF4F9] rounded-md">
                {(['sm', 'md', 'lg'] as const).map((sz, i) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => onChangeFontSize(sz)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      fontSize === sz
                        ? 'bg-white text-[#0F2942] shadow-xs'
                        : 'text-[#526B84] hover:text-[#0F2942]'
                    }`}
                  >
                    {i === 0 ? 'A-' : i === 1 ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5EEF5]">
              <div className="flex items-center justify-between text-xs text-[#526B84] mb-1.5">
                <span>Кітапты оқу барысы</span>
                <span className="font-book-mono font-semibold text-[#0F2942]">
                  {completedChapterIds.length}/{ALL_CHAPTERS.length}
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#EEF4F9] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#15803D] transition-all duration-300"
                  style={{
                    width: `${Math.round((completedChapterIds.length / ALL_CHAPTERS.length) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Chapter Sections Quick Jump */}
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-4 hidden lg:block">
            <div className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase mb-3">
              Осы беттің бөлімшелері
            </div>
            <nav className="space-y-1.5">
              {chapter.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-xs text-[#334E68] hover:text-[#0F2942] py-1 leading-snug transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </div>

          {/* Compact Chapter List */}
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-4 hidden lg:block">
            <div className="text-xs font-semibold tracking-wider text-[#526B84] uppercase mb-3">
              Тараулар тізімі
            </div>
            <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
              {ALL_CHAPTERS.map((ch) => {
                const isActive = ch.id === chapter.id;
                const isDone = completedChapterIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelectChapter(ch.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F2942] text-white font-semibold'
                        : 'text-[#334E68] hover:bg-[#F2F7FB] hover:text-[#0F2942]'
                    }`}
                  >
                    <span className="truncate">
                      <span className={`font-book-mono mr-1.5 ${isActive ? 'text-[#7DD3FC]' : 'text-[#0284C7]'}`}>
                        {ch.order <= 10 ? `${ch.order}.` : '11.'}
                      </span>
                      {ch.title.replace(/^\d+-тарау\.\s*/, '')}
                    </span>
                    {isDone && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#86EFAC]' : 'text-[#15803D]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={onOpenBibliography}
                className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-[#334E68] hover:bg-[#F2F7FB] hover:text-[#0F2942] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="font-book-mono text-[#0284C7]">12.</span>
                <span>Пайдаланылған дереккөздер</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right: Main Book Page */}
        <article className="lg:col-span-9 bg-white border border-[#D8E4EE] rounded-2xl p-6 sm:p-10 lg:p-14 shadow-xs">
          {/* Top Chapter Progress & Metadata */}
          <div className="pb-6 border-b border-[#E5EEF5]">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#526B84]">
              <div className="flex flex-wrap items-center gap-2 font-book-mono">
                <span className="font-semibold text-[#0284C7]">{chapter.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Бет {chapter.order} / {ALL_CHAPTERS.length + 1}</span>
                <span aria-hidden="true">·</span>
                <span>Оқу уақыты: ~{chapter.readingMinutes} мин</span>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(chapter.id)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#15803D]'
                    : 'bg-[#F8FAFC] border-[#D8E4EE] text-[#486581] hover:text-[#0F2942]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Оқылды' : 'Оқылды деп белгілеу'}</span>
              </button>
            </div>

            <h1 className="font-book-serif text-3xl sm:text-4xl font-bold text-[#0F2942] mt-4 leading-[1.2] text-balance">
              {chapter.title}
            </h1>
            <p className="text-base sm:text-lg text-[#486581] mt-2.5 leading-relaxed max-w-3xl">
              {chapter.subtitle}
            </p>

            {/* Learning Objectives */}
            <div className="mt-6 bg-[#F6FAFD] border border-[#D8E4EE] rounded-xl p-4 sm:p-5">
              <div className="text-xs font-semibold tracking-wider text-[#0F2942] uppercase mb-2.5">
                Тараудың оқу мақсаттары
              </div>
              <ul className="space-y-1.5 text-sm text-[#334E68]">
                {chapter.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-book-mono text-xs font-semibold text-[#0284C7] pt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Quantitative Indicators */}
          <section className="my-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {chapter.keyStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#F8FAFC] border border-[#E5EEF5] rounded-xl p-4"
              >
                <div className="text-xs text-[#526B84] font-medium">{stat.label}</div>
                <div className="font-book-mono text-2xl font-bold text-[#0F2942] mt-1">
                  {stat.value}
                </div>
                <div className="text-xs text-[#486581] mt-1.5 leading-snug">{stat.context}</div>
              </div>
            ))}
          </section>

          {/* Inline Term Definition Reader Box (when user clicks a highlighted term in prose) */}
          {activeInlineTerm && (
            <div className="my-6 bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-4 sm:p-5 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-xs font-semibold text-[#0284C7] uppercase tracking-wider">
                    Ғылыми анықтама
                  </span>
                  <span className="font-book-mono text-xs text-[#526B84]">
                    ({activeInlineTerm.termLatinOrEn})
                  </span>
                </div>
                <h4 className="font-book-serif text-lg font-bold text-[#0F2942]">
                  {activeInlineTerm.termKk}
                </h4>
                <p className="text-sm text-[#1E3A5F] leading-relaxed">
                  {activeInlineTerm.definitionKk}
                </p>
                {activeInlineTerm.unitOrFormula && (
                  <div className="font-book-mono text-xs text-[#0F2942] pt-1">
                    Формула / өлшем: {activeInlineTerm.unitOrFormula}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveInlineTerm(null)}
                aria-label="Анықтаманы жабу"
                className="p-1.5 rounded-lg text-[#526B84] hover:text-[#0F2942] hover:bg-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Academic Sections */}
          <div className="space-y-10 mt-8">
            {chapter.sections.map((section, sIdx) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                <h2 className="font-book-serif text-2xl font-bold text-[#0F2942] leading-snug">
                  {section.title}
                </h2>

                <div className="space-y-4 max-w-[68ch]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`font-book-serif text-[#1A2E44] ${proseSizeClass} ${
                        sIdx === 0 && pIdx === 0 ? 'book-drop-cap' : ''
                      }`}
                    >
                      {renderRichParagraph(para)}
                    </p>
                  ))}
                </div>

                {/* Analytical Bullets */}
                {section.bullets && (
                  <div className="max-w-[68ch] bg-[#F8FAFC] border border-[#E5EEF5] rounded-xl p-5 space-y-3">
                    {section.bulletTitle && (
                      <h3 className="font-book-sans text-sm font-bold text-[#0F2942]">
                        {section.bulletTitle}
                      </h3>
                    )}
                    <ul className="space-y-2.5 text-sm text-[#334E68] leading-relaxed">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <ChevronRight className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-[#0F2942]">{b.label}: </span>
                            <span>{renderRichParagraph(b.text)}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Editorial Pull Quote (Hairline top & bottom, no thick left bar) */}
                {section.pullQuote && (
                  <blockquote className="my-8 py-6 border-y border-[#CBD9E6] max-w-[68ch]">
                    <p className="font-book-serif italic text-xl sm:text-2xl text-[#0F2942] leading-relaxed">
                      {section.pullQuote.quote}
                    </p>
                    <footer className="mt-3 text-xs font-book-sans text-[#526B84]">
                      — {section.pullQuote.attribution}
                    </footer>
                  </blockquote>
                )}

                {/* Cause-and-Effect Chain */}
                {section.causeEffectChain && (
                  <div className="my-6 bg-[#F6FAFD] border border-[#D8E4EE] rounded-xl p-5 space-y-4">
                    <div className="text-xs font-semibold tracking-wider text-[#0F2942] uppercase">
                      {section.causeEffectChain.title}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {section.causeEffectChain.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="bg-white border border-[#D8E4EE] rounded-lg p-4 flex flex-col justify-between"
                        >
                          <div>
                            <div className="font-book-mono text-[11px] font-semibold text-[#0284C7]">
                              {step.stage}
                            </div>
                            <h4 className="font-semibold text-sm text-[#0F2942] mt-1">
                              {step.title}
                            </h4>
                            <p className="text-xs text-[#334E68] mt-1.5 leading-relaxed">
                              {renderRichParagraph(step.mechanism)}
                            </p>
                          </div>
                          {step.metric && (
                            <div className="mt-3 pt-2 border-t border-[#E5EEF5] font-book-mono text-xs font-semibold text-[#15803D]">
                              {step.metric}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Inline Section Comparison Table */}
                {section.comparisonTable && (
                  <div className="my-6">
                    <h3 className="font-book-serif text-lg font-bold text-[#0F2942] mb-3">
                      {section.comparisonTable.caption}
                    </h3>
                    <div className="overflow-x-auto border border-[#D8E4EE] rounded-xl">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#0F2942] text-white">
                            {section.comparisonTable.headers.map((header, idx) => (
                              <th key={idx} className="py-3 px-4 font-semibold whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5EEF5] bg-white">
                          {section.comparisonTable.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#F6FAFD]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3 px-4 leading-snug ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#0F2942]'
                                      : 'text-[#334E68] font-book-sans tabular-nums'
                                  }`}
                                >
                                  {renderRichParagraph(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2 text-xs text-[#526B84]">{section.comparisonTable.source}</p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Photographic / Scientific Illustration Figure */}
          {chapter.imageFigure && (
            <figure className="my-10">
              <div className="rounded-xl overflow-hidden border border-[#D8E4EE] bg-[#EEF4F9]">
                {!imgError ? (
                  <img
                    src={chapter.imageFigure.src}
                    alt={chapter.imageFigure.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full max-h-[460px] object-cover"
                  />
                ) : (
                  <div className="h-64 flex items-center justify-center p-6 text-sm text-[#526B84]">
                    {chapter.imageFigure.alt}
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-[#526B84] leading-relaxed">
                <span className="font-semibold text-[#0F2942]">
                  {chapter.imageFigure.figureNumber}.{' '}
                </span>
                {chapter.imageFigure.caption}{' '}
                <span className="italic">({chapter.imageFigure.credit})</span>
              </figcaption>
            </figure>
          )}

          {/* Interactive Scientific Model / Chart / Map */}
          {chapter.interactiveFigure && (
            <InteractiveVisualRenderer figure={chapter.interactiveFigure} />
          )}

          {chapter.extraInteractiveFigures?.map((extraFig) => (
            <InteractiveVisualRenderer key={extraFig.visualId} figure={extraFig} />
          ))}

          {/* Comparative Scientific Data Table */}
          {chapter.dataTable && (
            <section className="my-10">
              <h3 className="font-book-serif text-lg font-bold text-[#0F2942] mb-3">
                {chapter.dataTable.caption}
              </h3>
              <div className="overflow-x-auto border border-[#D8E4EE] rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0F2942] text-white">
                      {chapter.dataTable.headers.map((header, idx) => (
                        <th key={idx} className="py-3 px-4 font-semibold whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EEF5] bg-white">
                    {chapter.dataTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#F6FAFD]">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 leading-snug ${
                              cIdx === 0
                                ? 'font-semibold text-[#0F2942]'
                                : 'text-[#334E68] font-book-sans tabular-nums'
                            }`}
                          >
                            {renderRichParagraph(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-[#526B84]">{chapter.dataTable.source}</p>
            </section>
          )}

          {chapter.extraDataTables?.map((extraTbl, tblIdx) => (
            <section key={tblIdx} className="my-10">
              <h3 className="font-book-serif text-lg font-bold text-[#0F2942] mb-3">
                {extraTbl.caption}
              </h3>
              <div className="overflow-x-auto border border-[#D8E4EE] rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0F2942] text-white">
                      {extraTbl.headers.map((header, idx) => (
                        <th key={idx} className="py-3 px-4 font-semibold whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EEF5] bg-white">
                    {extraTbl.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#F6FAFD]">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 leading-snug ${
                              cIdx === 0
                                ? 'font-semibold text-[#0F2942]'
                                : 'text-[#334E68] font-book-sans tabular-nums'
                            }`}
                          >
                            {renderRichParagraph(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-[#526B84]">{extraTbl.source}</p>
            </section>
          ))}

          {/* Chapter Terminology Block */}
          {chapter.termIds.length > 0 && (
            <section className="my-10 pt-8 border-t border-[#E5EEF5]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-[#0284C7]" />
                  <h3 className="font-book-serif text-lg font-bold text-[#0F2942]">
                    Тараудағы негізгі ғылыми терминдер
                  </h3>
                </div>
                <span className="text-xs text-[#526B84]">
                  Толық глоссарийден көру үшін терминді басыңыз
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {chapter.termIds.map((tId) => {
                  const t = SCIENTIFIC_GLOSSARY[tId];
                  if (!t) return null;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onOpenGlossaryWithTerm(t.id)}
                      className="text-left p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E5EEF5] hover:border-[#0284C7] transition-colors cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-sm text-[#0F2942]">{t.termKk}</span>
                        <span className="font-book-mono text-[11px] text-[#0284C7]">
                          {t.termLatinOrEn}
                        </span>
                      </div>
                      <p className="text-xs text-[#486581] mt-1 line-clamp-2 leading-relaxed">
                        {t.definitionKk}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Self-Check Seminar Questions */}
          {(chapter.selfCheck || (chapter.extraSelfChecks && chapter.extraSelfChecks.length > 0)) && (
            <section className="my-10 space-y-5">
              {[
                ...(chapter.selfCheck ? [chapter.selfCheck] : []),
                ...(chapter.extraSelfChecks || []),
              ].map((qItem, qIdx) => {
                const pickedIdx = selectedAnswers[qIdx] ?? null;
                return (
                  <div
                    key={qIdx}
                    className="bg-[#F6FAFD] border border-[#D8E4EE] rounded-xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wider text-[#0F2942] uppercase">
                      <span className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-[#0284C7]" />
                        <span>Студенттің өзін-өзі тексеру сұрағы</span>
                      </span>
                      <span className="font-book-mono text-[#526B84]">№{qIdx + 1}</span>
                    </div>
                    <p className="font-book-serif text-base sm:text-lg font-semibold text-[#0F2942]">
                      {qItem.question}
                    </p>
                    <div className="space-y-2">
                      {qItem.options.map((opt, idx) => {
                        const isPicked = pickedIdx === idx;
                        const isCorrect = idx === qItem.correctIndex;
                        const showResult = pickedIdx !== null;

                        let btnStyle =
                          'bg-white border-[#D8E4EE] text-[#1E3A5F] hover:border-[#0284C7]';
                        if (showResult) {
                          if (isCorrect) {
                            btnStyle = 'bg-[#ECFDF5] border-[#15803D] text-[#14532D] font-semibold';
                          } else if (isPicked && !isCorrect) {
                            btnStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [qIdx]: idx }))
                            }
                            className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer flex items-start gap-3 ${btnStyle}`}
                          >
                            <span className="font-book-mono text-xs font-semibold pt-0.5">
                              {String.fromCharCode(65 + idx)})
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {pickedIdx !== null && (
                      <div className="pt-3 border-t border-[#D8E4EE] text-xs sm:text-sm leading-relaxed text-[#0F2942]">
                        <span className="font-semibold">
                          {pickedIdx === qItem.correctIndex
                            ? 'Дұрыс жауап. '
                            : 'Ғылыми түсініктеме: '}
                        </span>
                        {qItem.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* Chapter References */}
          {chapter.chapterReferences && chapter.chapterReferences.length > 0 && (
            <section className="my-10 pt-6 border-t border-[#E5EEF5]">
              <h3 className="font-book-serif text-lg font-bold text-[#0F2942] mb-3">
                Тарау бойынша пайдаланылған ғылыми дереккөздер
              </h3>
              <ol className="space-y-2 text-xs text-[#486581] leading-relaxed">
                {chapter.chapterReferences.map((ref, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-book-mono font-semibold text-[#0284C7] shrink-0">
                      [{idx + 1}]
                    </span>
                    <span className="break-words">{ref}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Bottom Previous / Next Page Navigation */}
          <nav
            aria-label="Кітап беттері арасында өту"
            className="mt-12 pt-6 border-t border-[#E5EEF5] flex flex-wrap items-center justify-between gap-4"
          >
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className="inline-flex items-center gap-2.5 px-4 py-3 rounded-lg border border-[#D8E4EE] bg-white text-sm font-semibold text-[#0F2942] hover:bg-[#F2F7FB] transition-colors cursor-pointer max-w-xs"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <div className="text-left truncate">
                  <div className="text-[11px] font-book-mono text-[#526B84]">Алдыңғы бет</div>
                  <div className="truncate">{prevChapter.numberLabel}</div>
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenCover}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-[#D8E4EE] bg-white text-sm font-semibold text-[#0F2942] hover:bg-[#F2F7FB] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Мұқабаға оралу</span>
              </button>
            )}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1B3B5C] transition-colors cursor-pointer max-w-xs"
              >
                <div className="text-right truncate">
                  <div className="text-[11px] font-book-mono text-[#BAE6FD]">Келесі бет</div>
                  <div className="truncate">{nextChapter.numberLabel}</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenBibliography}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1B3B5C] transition-colors cursor-pointer"
              >
                <div className="text-right">
                  <div className="text-[11px] font-book-mono text-[#BAE6FD]">Келесі бет</div>
                  <div>Ғылыми дереккөздер</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
};
