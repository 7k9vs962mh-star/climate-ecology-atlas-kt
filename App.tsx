import { useEffect, useState } from 'react';
import { BibliographyView } from './components/BibliographyView';
import { BookCover } from './components/BookCover';
import { BookHeader } from './components/BookHeader';
import { ChapterView } from './components/ChapterView';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { TableOfContents } from './components/TableOfContents';
import { ALL_CHAPTERS } from './data/bookIndex';
import { BookViewMode } from './types/book';

const STORAGE_KEY_READ = 'climate_ecology_book_read_chapters_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<BookViewMode>('cover');
  const [activeChapterId, setActiveChapterId] = useState<string>('ch-01');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [highlightedTermId, setHighlightedTermId] = useState<string | null>(null);
  const [completedChapterIds, setCompletedChapterIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_READ);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_READ, JSON.stringify(completedChapterIds));
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [completedChapterIds]);

  const handleNavigate = (view: BookViewMode, chapterId?: string) => {
    if (chapterId) {
      setActiveChapterId(chapterId);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setCurrentView('chapter');
  };

  const handleToggleComplete = (chapterId: string) => {
    setCompletedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const handleOpenGlossaryWithTerm = (termId: string) => {
    setHighlightedTermId(termId);
    setGlossaryOpen(true);
  };

  const activeChapter =
    ALL_CHAPTERS.find((c) => c.id === activeChapterId) || ALL_CHAPTERS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0F2338]">
      <BookHeader
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenGlossary={() => {
          setHighlightedTermId(null);
          setGlossaryOpen(true);
        }}
        activeChapterId={activeChapterId}
      />

      {/* Mobile / Tablet Quick Bar for small screens */}
      <div className="md:hidden bg-white border-b border-[#D8E4EE] px-4 py-2 flex items-center gap-2 overflow-x-auto text-xs font-medium">
        <button
          type="button"
          onClick={() => handleNavigate('cover')}
          className={`px-2.5 py-1 rounded whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'cover' ? 'bg-[#0F2942] text-white' : 'text-[#486581]'
          }`}
        >
          Мұқаба
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('toc')}
          className={`px-2.5 py-1 rounded whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'toc' ? 'bg-[#0F2942] text-white' : 'text-[#486581]'
          }`}
        >
          Мазмұны
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('chapter', activeChapterId)}
          className={`px-2.5 py-1 rounded whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'chapter' ? 'bg-[#0F2942] text-white' : 'text-[#486581]'
          }`}
        >
          {activeChapter.numberLabel}
        </button>
        <button
          type="button"
          onClick={() => handleNavigate('bibliography')}
          className={`px-2.5 py-1 rounded whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'bibliography' ? 'bg-[#0F2942] text-white' : 'text-[#486581]'
          }`}
        >
          Дереккөздер
        </button>
      </div>

      <div className="flex-1">
        {currentView === 'cover' && (
          <BookCover
            onStartReading={() => handleSelectChapter('ch-01')}
            onOpenToc={() => handleNavigate('toc')}
            onSelectChapter={handleSelectChapter}
          />
        )}

        {currentView === 'toc' && (
          <TableOfContents
            completedChapterIds={completedChapterIds}
            activeChapterId={activeChapterId}
            onSelectChapter={handleSelectChapter}
            onOpenBibliography={() => handleNavigate('bibliography')}
          />
        )}

        {currentView === 'chapter' && (
          <ChapterView
            chapter={activeChapter}
            completedChapterIds={completedChapterIds}
            fontSize={fontSize}
            onChangeFontSize={setFontSize}
            onSelectChapter={handleSelectChapter}
            onOpenBibliography={() => handleNavigate('bibliography')}
            onOpenCover={() => handleNavigate('cover')}
            onToggleComplete={handleToggleComplete}
            onOpenGlossaryWithTerm={handleOpenGlossaryWithTerm}
          />
        )}

        {currentView === 'bibliography' && (
          <BibliographyView
            onBackToConclusion={() => handleSelectChapter('ch-11')}
            onOpenToc={() => handleNavigate('toc')}
          />
        )}
      </div>

      <footer className="border-t border-[#D8E4EE] bg-white mt-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#526B84]">
          <div>
            «Климаттың экологияға әсерінің заманауи ерекшеліктері» · Академиялық электрондық оқу басылымы
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('toc')}
              className="hover:text-[#0F2942] cursor-pointer"
            >
              Мазмұны
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('bibliography')}
              className="hover:text-[#0F2942] cursor-pointer"
            >
              Дереккөздер
            </button>
            <button
              type="button"
              onClick={() => {
                setHighlightedTermId(null);
                setGlossaryOpen(true);
              }}
              className="hover:text-[#0F2942] cursor-pointer"
            >
              Ғылыми глоссарий
            </button>
          </div>
        </div>
      </footer>

      <GlossaryDrawer
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        highlightedTermId={highlightedTermId}
      />
    </div>
  );
}
