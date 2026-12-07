import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { BIBLIOGRAPHY_ENTRIES, CHAPTERS_PART_3 } from './chaptersPart3';
import { BookChapter } from '../types/book';

export const BOOK_METADATA = {
  title: 'Климаттың экологияға әсерінің заманауи ерекшеліктері. Климаттың ғаламдық өзгерістерінің экологиялық салдары.',
  shortTitle: 'Климат және Экология',
  audience: 'Университеттің экология мамандығы студенттеріне арналған интерактивті электрондық ғылыми-танымдық кітап',
  edition: 'Академиялық интерактивті басылым · 2026',
  coverImage: '/src/assets/images/book_cover_climate_ecology_1796602715997.jpg',
  dataSourcesNote: 'IPCC AR6, WMO, NASA, UNEP, FAO және Қазгидромет деректері негізінде',
};

export const ALL_CHAPTERS: BookChapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
].sort((a, b) => a.order - b.order);

export { BIBLIOGRAPHY_ENTRIES };
