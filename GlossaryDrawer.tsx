import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { GLOSSARY_LIST } from '../data/glossary';
import { ScientificTerm } from '../types/book';

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  highlightedTermId?: string | null;
}

export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({
  isOpen,
  onClose,
  highlightedTermId,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Барлығы');

  const categories = [
    'Барлығы',
    'Климат жүйесі',
    'Атмосфера және энергия',
    'Криосфера және мұхит',
    'Экожүйе және биосфера',
    'Бейімделу және саясат',
  ];

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_LIST.filter((item: ScientificTerm) => {
      const catOk = selectedCategory === 'Барлығы' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.termKk.toLowerCase().includes(q) ||
        item.termLatinOrEn.toLowerCase().includes(q) ||
        item.definitionKk.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F2338]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Ғылыми терминдер сөздігі"
    >
      <div className="w-full max-w-xl bg-white h-full flex flex-col border-l border-[#D8E4EE] shadow-xl">
        {/* Header */}
        <div className="p-5 border-b border-[#E5EEF5] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-book-serif text-xl font-bold text-[#0F2942]">
              Ғылыми терминдер глоссарийі
            </h2>
            <p className="text-xs text-[#526B84] mt-0.5">
              Климатология мен экологияның негізгі ұғымдары ({GLOSSARY_LIST.length} термин)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Жабу"
            className="p-2 rounded-lg text-[#526B84] hover:text-[#0F2942] hover:bg-[#EEF4F9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter */}
        <div className="p-4 border-b border-[#E5EEF5] space-y-3 bg-[#F8FAFC]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#526B84] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Терминді қазақша немесе ағылшынша іздеңіз..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#D8E4EE] rounded-lg focus:outline-none focus:border-[#0284C7] text-[#0F2942]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-white border border-[#D8E4EE] text-[#486581] hover:text-[#0F2942]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto p-5 divide-y divide-[#E5EEF5]">
          {filteredTerms.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#526B84]">
              Сұраныс бойынша термин табылмады.
            </div>
          ) : (
            filteredTerms.map((term) => {
              const isHighlighted = highlightedTermId === term.id;
              return (
                <div
                  key={term.id}
                  className={`py-4 ${isHighlighted ? 'bg-[#F0F9FF] -mx-3 px-3 rounded-lg' : ''}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-book-serif text-base font-bold text-[#0F2942]">
                      {term.termKk}
                    </h3>
                    <span className="font-book-mono text-xs text-[#0284C7]">
                      {term.termLatinOrEn}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#15803D] font-medium mt-0.5">
                    {term.category}
                  </div>
                  <p className="text-sm text-[#334E68] leading-relaxed mt-2">
                    {term.definitionKk}
                  </p>
                  {term.unitOrFormula && (
                    <div className="mt-2 font-book-mono text-xs text-[#0F2942] bg-[#F2F7FB] inline-block px-2.5 py-1 rounded border border-[#D8E4EE]">
                      {term.unitOrFormula}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
