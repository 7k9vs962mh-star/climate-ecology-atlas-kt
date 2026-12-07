export type BookViewMode = 'cover' | 'toc' | 'chapter' | 'bibliography';

export type InteractiveVisualId =
  | 'ch1-global-temp-history'
  | 'ch1-temp-anomaly-map'
  | 'climate-spheres'
  | 'ghg-forcing'
  | 'temp-ssp-chart'
  | 'sea-level-chart'
  | 'water-soil-cycle'
  | 'biome-thresholds'
  | 'extremes-causal'
  | 'world-regions-map'
  | 'adaptation-levers';

export interface ScientificTerm {
  id: string;
  termKk: string;
  termLatinOrEn: string;
  category:
    | 'Климат жүйесі'
    | 'Атмосфера және энергия'
    | 'Криосфера және мұхит'
    | 'Экожүйе және биосфера'
    | 'Бейімделу және саясат';
  definitionKk: string;
  unitOrFormula?: string;
}

export interface CauseEffectStep {
  stage: string;
  title: string;
  mechanism: string;
  metric?: string;
}

export interface DataTableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
  source: string;
}

export interface ImageFigureBlock {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  credit: string;
}

export interface InteractiveFigureBlock {
  visualId: InteractiveVisualId;
  figureNumber: string;
  title: string;
  caption: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  paragraphs: string[];
  bulletTitle?: string;
  bullets?: { label: string; text: string }[];
  pullQuote?: {
    quote: string;
    attribution: string;
  };
  causeEffectChain?: {
    title: string;
    steps: CauseEffectStep[];
  };
  comparisonTable?: DataTableBlock;
}

export interface SelfCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BookChapter {
  id: string;
  numberLabel: string;
  order: number;
  title: string;
  subtitle: string;
  readingMinutes: number;
  learningObjectives: string[];
  keyStats: { label: string; value: string; context: string }[];
  sections: ChapterSection[];
  imageFigure?: ImageFigureBlock;
  interactiveFigure?: InteractiveFigureBlock;
  extraInteractiveFigures?: InteractiveFigureBlock[];
  dataTable?: DataTableBlock;
  extraDataTables?: DataTableBlock[];
  termIds: string[];
  selfCheck?: SelfCheckQuestion;
  extraSelfChecks?: SelfCheckQuestion[];
  chapterReferences?: string[];
  isConclusion?: boolean;
}

export interface BibliographyEntry {
  id: string;
  organization: string;
  year: string;
  title: string;
  details: string;
  url: string;
  category: 'Халықаралық ғылыми баяндамалар' | 'Ғарыштық және климаттық мониторинг' | 'Орталық Азия және Қазақстан деректері';
}
