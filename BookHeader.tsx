import React from 'react';
import { BookViewMode } from '../types/book';

interface BookHeaderProps {
  currentView: BookViewMode;
  onNavigate: (view: BookViewMode, chapterId?: string) => void;
  onOpenGlossary: () => void;
  activeChapterId: string;
}

export const BookHeader: React.FC<BookHeaderProps> = ({
  currentView,
  onNavigate,
  onOpenGlossary,
  activeChapterId,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D8E4EE]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          className="font-book-serif text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0284C7] transition-colors"
        >
          Климат және Экология
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Кітап бөлімдері"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#486581]"
        >
          <button
            type="button"
            onClick={() => onNavigate('cover')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F2942] ${
              currentView === 'cover' ? 'text-[#0F2942] underline underline-offset-4 decoration-[#0284C7] decoration-2' : ''
            }`}
          >
            Мұқаба
          </button>
          <button
            type="button"
            onClick={() => onNavigate('toc')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F2942] ${
              currentView === 'toc' ? 'text-[#0F2942] underline underline-offset-4 decoration-[#0284C7] decoration-2' : ''
            }`}
          >
            Мазмұны
          </button>
          <button
            type="button"
            onClick={() => onNavigate('chapter', activeChapterId)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F2942] ${
              currentView === 'chapter' && activeChapterId !== 'ch-11'
                ? 'text-[#0F2942] underline underline-offset-4 decoration-[#0284C7] decoration-2'
                : ''
            }`}
          >
            Тараулар
          </button>
          <button
            type="button"
            onClick={() => onNavigate('chapter', 'ch-11')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F2942] ${
              currentView === 'chapter' && activeChapterId === 'ch-11'
                ? 'text-[#0F2942] underline underline-offset-4 decoration-[#0284C7] decoration-2'
                : ''
            }`}
          >
            Қорытынды
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bibliography')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0F2942] ${
              currentView === 'bibliography' ? 'text-[#0F2942] underline underline-offset-4 decoration-[#0284C7] decoration-2' : ''
            }`}
          >
            Дереккөздер
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGlossary}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#1B3B5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ғылыми глоссарий
          </button>
        </div>
      </div>
    </header>
  );
};
