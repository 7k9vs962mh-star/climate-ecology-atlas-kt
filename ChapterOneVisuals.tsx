import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* 1. Chapter 1 Visual A: Global Temperature Anomaly (1850–2024)              */
/*    Baseline: 1850–1900 pre-industrial period                               */
/* -------------------------------------------------------------------------- */
interface TempPoint {
  year: number;
  annual: number;
  decadal: number;
  note: string;
}

const TEMP_HISTORY: TempPoint[] = [
  { year: 1850, annual: -0.08, decadal: -0.04, note: 'Аспаптық бақылаулардың жаһандық біріктірілген басталу кезеңі (HadCRUT5)' },
  { year: 1860, annual: -0.05, decadal: -0.03, note: '1850–1900 базалық кезең ішіндегі табиғи тербеліс' },
  { year: 1875, annual: -0.02, decadal: -0.01, note: '1850–1900 жж. орташа деңгейге жақын тепе-теңдік' },
  { year: 1890, annual: -0.09, decadal: -0.02, note: 'Кракатау жанартауынан кейінгі уақытша салқындау ізі' },
  { year: 1900, annual: 0.04, decadal: 0.01, note: '1850–1900 жж. базалық 51 жылдық кезеңнің аяқталуы (орташа = 0,00 °C)' },
  { year: 1920, annual: 0.06, decadal: 0.05, note: 'ХХ ғасыр басындағы баяу жылыну үрдісі' },
  { year: 1940, annual: 0.28, decadal: 0.21, note: 'Солтүстік Атлантика мен Екінші дүниежүзілік соғыс кезеңіндегі жылы фаза' },
  { year: 1955, annual: 0.14, decadal: 0.17, note: 'Өнеркәсіптік сульфатты аэрозольдер әсерінен уақытша тұрақтану' },
  { year: 1970, annual: 0.22, decadal: 0.20, note: 'Қазіргі жеделдеген антропогендік жылыну кезеңінің басталуы' },
  { year: 1980, annual: 0.42, decadal: 0.36, note: 'Әр онжылдықта +0,18–0,20 °C қарқынмен өсу басталды' },
  { year: 1990, annual: 0.58, decadal: 0.52, note: 'IPCC-тің алғашқы бағалау баяндамасы жарияланған жыл' },
  { year: 1998, annual: 0.78, decadal: 0.67, note: 'Қуатты Эль-Ниньо аясындағы сол кезеңдегі рекордтық жыл' },
  { year: 2005, annual: 0.86, decadal: 0.82, note: 'Арктикалық күшейтудің айқын көрініс табуы' },
  { year: 2010, annual: 0.94, decadal: 0.92, note: '2011–2020 жж. орташа +1,09 °C онжылдық қарсаңы' },
  { year: 2016, annual: 1.28, decadal: 1.09, note: 'Эль-Ниньо және парниктік тренд қабаттасуы (+1,09 °C 2011–2020 орташасы, IPCC AR6)' },
  { year: 2020, annual: 1.26, decadal: 1.18, note: 'Ла-Нинья жағдайына қарамастан рекордтық жылу сақталды (NASA GISS)' },
  { year: 2023, annual: 1.45, decadal: 1.27, note: 'WMO ресми дерегі: +1,45 °C (±0,12 °C), 1850–1900 базасына қатысты' },
  { year: 2024, annual: 1.55, decadal: 1.32, note: 'WMO бағалауы: жекелеген жылдық орташа алғаш рет +1,5 °C межесінен асты' },
];

export const GlobalTemperatureHistoryChart: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(TEMP_HISTORY.length - 2); // 2023 default
  const [showDecadal, setShowDecadal] = useState<boolean>(true);

  const w = 720;
  const h = 300;
  const padL = 56;
  const padR = 24;
  const padT = 24;
  const padB = 40;
  const minYear = 1850;
  const maxYear = 2026;
  const minT = -0.3;
  const maxT = 1.75;

  const getX = (yr: number) => padL + ((yr - minYear) / (maxYear - minYear)) * (w - padL - padR);
  const getY = (t: number) => h - padB - ((t - minT) / (maxT - minT)) * (h - padT - padB);

  const annualPath = TEMP_HISTORY.map(
    (p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.year).toFixed(1)} ${getY(p.annual).toFixed(1)}`
  ).join(' ');

  const decadalPath = TEMP_HISTORY.map(
    (p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.year).toFixed(1)} ${getY(p.decadal).toFixed(1)}`
  ).join(' ');

  const activePoint = TEMP_HISTORY[selectedIndex];

  const milestones = [
    { label: '1850–1900 (База)', year: 1900 },
    { label: '1970 (Үдеу басы)', year: 1970 },
    { label: '2016 (+1,09 °C онж.)', year: 2016 },
    { label: '2023 (+1,45 °C)', year: 2023 },
    { label: '2024 (+1,55 °C)', year: 2024 },
  ];

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="flex flex-wrap items-center gap-1.5">
          {milestones.map((m) => {
            const idx = TEMP_HISTORY.findIndex((p) => p.year === m.year);
            const isSel = idx === selectedIndex;
            return (
              <button
                key={m.year}
                type="button"
                onClick={() => idx >= 0 && setSelectedIndex(idx)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSel
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowDecadal((v) => !v)}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
            showDecadal
              ? 'bg-[#F0F9FF] border-[#0284C7] text-[#0F2942]'
              : 'bg-white border-[#D8E4EE] text-[#526B84]'
          }`}
        >
          {showDecadal ? 'Онжылдық тренд: Қосулы' : 'Онжылдық тренд: Өшірулі'}
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px] h-auto select-none">
          {/* Shaded 1850-1900 Baseline Region */}
          <rect
            x={getX(1850)}
            y={padT}
            width={getX(1900) - getX(1850)}
            height={h - padT - padB}
            fill="#0284C7"
            fillOpacity={0.08}
          />
          <text
            x={(getX(1850) + getX(1900)) / 2}
            y={padT + 14}
            textAnchor="middle"
            className="fill-[#0284C7] text-[10px] font-semibold"
          >
            Базалық кезең
          </text>
          <text
            x={(getX(1850) + getX(1900)) / 2}
            y={padT + 26}
            textAnchor="middle"
            className="fill-[#0284C7] text-[10px] font-book-mono"
          >
            1850–1900 жж.
          </text>

          {/* Horizontal temperature grid lines */}
          {[0, 0.5, 1.0, 1.5].map((tVal) => {
            const y = getY(tVal);
            const isBaseline = tVal === 0;
            const isParis = tVal === 1.5;
            return (
              <g key={tVal}>
                <line
                  x1={padL}
                  y1={y}
                  x2={w - padR}
                  y2={y}
                  stroke={isBaseline ? '#0F2942' : isParis ? '#B45309' : '#E5EEF5'}
                  strokeDasharray={isParis ? '4 4' : isBaseline ? '2 2' : undefined}
                  strokeWidth={isBaseline || isParis ? 1.3 : 1}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#526B84] text-[11px] font-book-mono"
                >
                  {tVal > 0 ? `+${tVal.toFixed(1)}°` : '0,0°'}
                </text>
              </g>
            );
          })}

          <text x={w - padR} y={getY(1.5) - 6} textAnchor="end" className="fill-[#B45309] text-[10px] font-semibold">
            Париж келісімінің +1,5 °C шегі
          </text>
          <text x={padL + 6} y={getY(0) + 14} className="fill-[#0F2942] text-[10px] font-medium">
            Индустрияға дейінгі база (0,00 °C)
          </text>

          {/* Y-axis label */}
          <text
            x={14}
            y={h / 2}
            transform={`rotate(-90 14 ${h / 2})`}
            textAnchor="middle"
            className="fill-[#526B84] text-[11px] font-medium"
          >
            Ауытқу (°C)
          </text>

          {/* X-axis ticks */}
          {[1850, 1875, 1900, 1925, 1950, 1975, 2000, 2024].map((yr) => (
            <text
              key={yr}
              x={getX(yr)}
              y={h - 12}
              textAnchor="middle"
              className="fill-[#526B84] text-[11px] font-book-mono"
            >
              {yr}
            </text>
          ))}

          {/* Decadal smooth curve */}
          {showDecadal && (
            <path
              d={decadalPath}
              fill="none"
              stroke="#0284C7"
              strokeWidth={2.5}
              strokeDasharray="6 3"
            />
          )}

          {/* Annual trajectory */}
          <path d={annualPath} fill="none" stroke="#0F2942" strokeWidth={2.4} strokeLinejoin="round" />

          {/* Interactive nodes */}
          {TEMP_HISTORY.map((pt, idx) => {
            const cx = getX(pt.year);
            const cy = getY(pt.annual);
            const isSel = idx === selectedIndex;
            return (
              <g
                key={pt.year}
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className="cursor-pointer"
              >
                <circle cx={cx} cy={cy} r={12} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSel ? 6 : 3.8}
                  fill={pt.annual >= 1.4 ? '#B45309' : pt.year <= 1900 ? '#0284C7' : '#0F2942'}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Inspection Bar */}
      <div className="bg-[#F2F7FB] border border-[#D8E4EE] rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-book-mono font-bold text-[#0F2942] text-sm">
              {activePoint.year} жыл
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-book-mono font-semibold text-[#B45309]">
              Жылдық ауытқу: {activePoint.annual >= 0 ? `+${activePoint.annual.toFixed(2)}` : activePoint.annual.toFixed(2)} °C
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-book-mono text-[#0284C7]">
              Онжылдық тренд: {activePoint.decadal >= 0 ? `+${activePoint.decadal.toFixed(2)}` : activePoint.decadal.toFixed(2)} °C
            </span>
          </div>
          <p className="text-[#334E68]">{activePoint.note}</p>
        </div>
        <div className="text-[11px] font-book-mono text-[#526B84]">
          База: 1850–1900 жж. · Дереккөз: IPCC AR6 / WMO / NASA GISS
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Chapter 1 Visual B: Global Temperature Anomalies Geographic Map         */
/*    Observed warming asymmetry across continents, Arctic & oceans           */
/* -------------------------------------------------------------------------- */
interface AnomalyZone {
  id: string;
  name: string;
  anomalyRange: string;
  midpoint: number;
  fillHex: string;
  baseline: string;
  source: string;
  driver: string;
  ecoImpact: string;
  cx: number;
  cy: number;
}

const ANOMALY_ZONES: AnomalyZone[] = [
  {
    id: 'arctic',
    name: 'Арктика (66°N – 90°N)',
    anomalyRange: '+3,0 – +4,0 °C',
    midpoint: 3.5,
    fillHex: '#991B1B',
    baseline: '1979–2023 жж. (жаһандық база 1850–1900)',
    source: 'IPCC AR6 WGI / WMO Arctic Report',
    driver: 'Арктикалық күшейту: теңіз мұзы мен қар жамылғысы еріп, альбедо төмендеуі (оң кері байланыс).',
    ecoImpact: 'Мәңгі тоңның еруі, тундраның бұталануы, ақ аю мен теңіз сүтқоректілерінің тіршілік ортасының тарылуы.',
    cx: 410,
    cy: 42,
  },
  {
    id: 'eurasia-north',
    name: 'Солтүстік Еуразия және Сібір',
    anomalyRange: '+2,0 – +2,6 °C',
    midpoint: 2.3,
    fillHex: '#C2410C',
    baseline: '1850–1900 жж. салыстырғанда (2014–2023 орташа)',
    source: 'NASA GISTEMP / WMO',
    driver: 'Құрлықтық төмен жылу сыйымдылығы және қысқы-көктемгі қардың ерте еруі.',
    ecoImpact: 'Бореалдық тайгада зиянкестер мен өрт маусымының ұзаруы, термокарст көлдерінің көбеюі.',
    cx: 565,
    cy: 86,
  },
  {
    id: 'central-asia',
    name: 'Орталық Азия және Қазақстан',
    anomalyRange: '+1,8 – +2,3 °C',
    midpoint: 2.05,
    fillHex: '#DC2626',
    baseline: '1850–1900 жж. (Қазгидромет: +0,32 °C/10 жыл, 1976–2023)',
    source: 'Қазгидромет (2024) / WMO / IPCC AR6',
    driver: 'Терең континенттік климат, жазғы антициклондар және құрғақ топырақтан жасырын жылу шығынының аздығы.',
    ecoImpact: 'Тянь-Шань мұздықтарының шегінуі, дала экожүйесінің аридизациясы, Арал–Балқаш–Каспий су тапшылығы.',
    cx: 525,
    cy: 132,
  },
  {
    id: 'europe-med',
    name: 'Еуропа және Жерорта теңізі',
    anomalyRange: '+1,8 – +2,3 °C',
    midpoint: 2.0,
    fillHex: '#DC2626',
    baseline: '1850–1900 жж. салыстырғанда (Copernicus/WMO 2024)',
    source: 'WMO State of the Climate in Europe / IPCC AR6',
    driver: 'Африка-Жерорта теңізі жоғары қысым жүйелерінің жиілеуі және топырақ ылғалының азаюы.',
    ecoImpact: 'Альпі мұздықтарының жедел еруі, аптап толқындар, орман өрттері және оңтүстік ормандардың қуаңшылығы.',
    cx: 412,
    cy: 112,
  },
  {
    id: 'north-america',
    name: 'Солтүстік Америка',
    anomalyRange: '+1,5 – +2,1 °C',
    midpoint: 1.8,
    fillHex: '#EA580C',
    baseline: '1850–1900 жж. салыстырғанда (NOAA / NASA GISS)',
    source: 'NOAA / NASA GISTEMP v4',
    driver: 'Жоғары ендіктердегі қар-альбедо кері байланысы және батыс аймақтардағы мега-құрғақшылық.',
    ecoImpact: 'Канада бореалдық ормандарындағы ірі өрттер (2023 ж. ~15+ млн га), Колорадо бассейнінің су тапшылығы.',
    cx: 158,
    cy: 112,
  },
  {
    id: 'tropics-land',
    name: 'Тропикалық құрлық (Амазония, Африка, Оңт. Азия)',
    anomalyRange: '+1,2 – +1,6 °C',
    midpoint: 1.4,
    fillHex: '#D97706',
    baseline: '1850–1900 жж. салыстырғанда (IPCC AR6)',
    source: 'IPCC AR6 WGI / WMO',
    driver: 'Ылғалды тропиктерде булануға көбірек энергия жұмсалғанымен, орман кесу микроклиматты қыздырады.',
    ecoImpact: 'Ағзалардың тар термиялық төзімділік шегінен асып кетуі, Амазониядағы құрғақшылық күйзелісі.',
    cx: 228,
    cy: 224,
  },
  {
    id: 'global-ocean',
    name: 'Дүниежүзілік мұхит беті (орташа)',
    anomalyRange: '+0,88 – +1,05 °C',
    midpoint: 0.95,
    fillHex: '#0284C7',
    baseline: '1850–1900 жж. салыстырғанда (2011–2023 жж.)',
    source: 'IPCC AR6 WGI / NOAA ERSSTv5',
    driver: 'Судың жоғары меншікті жылу сыйымдылығы және терең қабаттармен араласуы (құрлықтан ~1,8× баяу жылынады).',
    ecoImpact: 'Теңіз ыстық толқындары, маржан рифтерінің жаппай ағаруы және фитопланктон өнімділігінің өзгеруі.',
    cx: 325,
    cy: 256,
  },
  {
    id: 'north-atlantic-blob',
    name: 'Солтүстік Атлантика «суық аймағы»',
    anomalyRange: '+0,2 – +0,5 °C',
    midpoint: 0.35,
    fillHex: '#0369A1',
    baseline: '1850–1900 жж. салыстырғанда (субполярлық Атлантика)',
    source: 'NASA GISS / IPCC AR6 Chapter 9',
    driver: 'Гренландиядан еріген тұщы судың келуі және Атлант меридионалдық айналымының (AMOC) баяулауы.',
    ecoImpact: 'Солтүстік Атлантикадағы балық түрлерінің миграциясы және Еуропа циклондық траекторияларының ығысуы.',
    cx: 315,
    cy: 96,
  },
];

export const WorldTemperatureAnomalyMap: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('central-asia');
  const activeZone = ANOMALY_ZONES.find((z) => z.id === selectedZoneId) || ANOMALY_ZONES[2];

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Geographic Map SVG */}
        <div className="lg:col-span-7 bg-[#EBF4FA] border border-[#D8E4EE] rounded-xl p-3 flex flex-col justify-between">
          <svg viewBox="0 0 800 370" className="w-full h-auto select-none">
            {/* Background ocean shading */}
            <rect x="0" y="0" width="800" height="370" rx="8" fill="#E3F0F9" />

            {/* Latitude guides */}
            <line x1="0" y1="62" x2="800" y2="62" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth={0.8} />
            <text x="12" y="56" className="fill-[#486581] text-[9px] font-book-mono">66°N АРКТИКА</text>
            <line x1="0" y1="190" x2="800" y2="190" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={0.9} />
            <text x="12" y="185" className="fill-[#486581] text-[9px] font-book-mono">0° ЭКВАТОР</text>

            {/* Arctic band overlay */}
            <rect
              x="40"
              y="12"
              width="720"
              height="48"
              rx="18"
              fill="#991B1B"
              fillOpacity={selectedZoneId === 'arctic' ? 0.35 : 0.2}
              stroke="#991B1B"
              strokeWidth={selectedZoneId === 'arctic' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('arctic')}
              className="cursor-pointer transition-opacity"
            />

            {/* North Atlantic Cooling Anomaly Zone */}
            <ellipse
              cx="315"
              cy="96"
              rx="38"
              ry="24"
              fill="#0369A1"
              fillOpacity={selectedZoneId === 'north-atlantic-blob' ? 0.45 : 0.25}
              stroke="#0369A1"
              strokeWidth={selectedZoneId === 'north-atlantic-blob' ? 2 : 1}
              onClick={() => setSelectedZoneId('north-atlantic-blob')}
              className="cursor-pointer"
            />

            {/* Continents color-coded by observed thermal anomaly */}
            {/* North America */}
            <path
              d="M 85,78 L 165,58 L 235,72 L 222,124 L 185,155 L 156,178 L 136,160 L 106,125 Z"
              fill="#EA580C"
              fillOpacity={selectedZoneId === 'north-america' ? 0.78 : 0.55}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'north-america' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('north-america')}
              className="cursor-pointer"
            />
            {/* Greenland */}
            <path
              d="M 255,34 L 315,28 L 325,65 L 278,76 Z"
              fill="#B91C1C"
              fillOpacity={0.62}
              stroke="#0F2942"
              strokeWidth={0.8}
              onClick={() => setSelectedZoneId('arctic')}
              className="cursor-pointer"
            />
            {/* South America (Tropics) */}
            <path
              d="M 185,192 L 245,198 L 278,238 L 244,312 L 210,336 L 192,265 Z"
              fill="#D97706"
              fillOpacity={selectedZoneId === 'tropics-land' ? 0.78 : 0.55}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'tropics-land' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('tropics-land')}
              className="cursor-pointer"
            />
            {/* Europe & Mediterranean */}
            <path
              d="M 365,68 L 448,58 L 465,112 L 420,132 L 368,124 Z"
              fill="#DC2626"
              fillOpacity={selectedZoneId === 'europe-med' ? 0.8 : 0.58}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'europe-med' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('europe-med')}
              className="cursor-pointer"
            />
            {/* Africa */}
            <path
              d="M 362,148 L 438,148 L 472,195 L 445,278 L 408,308 L 382,250 L 352,190 Z"
              fill="#D97706"
              fillOpacity={selectedZoneId === 'tropics-land' ? 0.78 : 0.55}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'tropics-land' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('tropics-land')}
              className="cursor-pointer"
            />
            {/* Northern Eurasia / Siberia */}
            <path
              d="M 465,60 L 675,58 L 712,96 L 650,118 L 465,112 Z"
              fill="#C2410C"
              fillOpacity={selectedZoneId === 'eurasia-north' ? 0.82 : 0.6}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'eurasia-north' ? 2 : 0.8}
              onClick={() => setSelectedZoneId('eurasia-north')}
              className="cursor-pointer"
            />
            {/* Central Asia & Kazakhstan highlight */}
            <path
              d="M 465,112 L 585,114 L 595,152 L 495,158 L 465,140 Z"
              fill="#DC2626"
              fillOpacity={selectedZoneId === 'central-asia' ? 0.88 : 0.65}
              stroke="#0F2942"
              strokeWidth={selectedZoneId === 'central-asia' ? 2.2 : 1}
              onClick={() => setSelectedZoneId('central-asia')}
              className="cursor-pointer"
            />
            {/* South & East Asia */}
            <path
              d="M 585,114 L 665,114 L 620,205 L 575,205 L 542,175 L 495,158 Z"
              fill="#D97706"
              fillOpacity={selectedZoneId === 'tropics-land' ? 0.78 : 0.55}
              stroke="#0F2942"
              strokeWidth={0.8}
              onClick={() => setSelectedZoneId('tropics-land')}
              className="cursor-pointer"
            />
            {/* Australia */}
            <path
              d="M 615,258 L 692,255 L 705,305 L 642,315 L 610,288 Z"
              fill="#EA580C"
              fillOpacity={0.55}
              stroke="#0F2942"
              strokeWidth={0.8}
              onClick={() => setSelectedZoneId('tropics-land')}
              className="cursor-pointer"
            />

            {/* Numeric Labels on Zones (Accessible, never hue-only!) */}
            {ANOMALY_ZONES.map((z) => {
              const isSel = z.id === selectedZoneId;
              return (
                <g
                  key={z.id}
                  onClick={() => setSelectedZoneId(z.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={z.cx - 30}
                    y={z.cy - 10}
                    width="60"
                    height="20"
                    rx="4"
                    fill={isSel ? '#0F2942' : '#FFFFFF'}
                    fillOpacity={isSel ? 0.96 : 0.9}
                    stroke={z.fillHex}
                    strokeWidth={isSel ? 1.8 : 1}
                  />
                  <text
                    x={z.cx}
                    y={z.cy + 4}
                    textAnchor="middle"
                    className={`text-[9.5px] font-book-mono font-bold ${
                      isSel ? 'fill-white' : 'fill-[#0F2942]'
                    }`}
                  >
                    +{z.midpoint.toFixed(1)} °C
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Thermal Scale Bar */}
          <div className="mt-2 pt-2 border-t border-[#D8E4EE] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#334E68] px-1">
            <span className="font-semibold text-[#0F2942]">Аномалия шкаласы (1850–1900 базасы):</span>
            <div className="flex items-center gap-2 font-book-mono">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-[#0369A1]" /> +0,3°
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-[#0284C7]" /> +0,9°
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-[#D97706]" /> +1,4°
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-[#DC2626]" /> +2,1°
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-xs bg-[#991B1B]" /> +3,5°C
              </span>
            </div>
          </div>
        </div>

        {/* Zone Profile Panel */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#D8E4EE] rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              Географиялық аймақ деректері
            </div>
            <h4 className="font-book-serif text-xl font-bold text-[#0F2942]">
              {activeZone.name}
            </h4>

            <div className="bg-white border border-[#E5EEF5] rounded-lg p-3">
              <div className="text-[11px] text-[#526B84]">Температуралық ауытқу диапазоны</div>
              <div className="font-book-mono text-2xl font-bold mt-0.5" style={{ color: activeZone.fillHex }}>
                {activeZone.anomalyRange}
              </div>
              <div className="text-[11px] text-[#526B84] mt-1">
                Салыстыру кезеңі: {activeZone.baseline}
              </div>
            </div>

            <div className="space-y-2 text-xs pt-1">
              <div>
                <span className="font-semibold text-[#0F2942]">Физикалық себебі: </span>
                <span className="text-[#334E68] leading-relaxed">{activeZone.driver}</span>
              </div>
              <div>
                <span className="font-semibold text-[#15803D]">Экологиялық салдары: </span>
                <span className="text-[#334E68] leading-relaxed">{activeZone.ecoImpact}</span>
              </div>
              <div className="font-book-mono text-[11px] text-[#526B84] pt-1">
                Дереккөз: {activeZone.source}
              </div>
            </div>
          </div>

          {/* Zone Quick Selectors */}
          <div className="pt-3 mt-3 border-t border-[#E5EEF5] flex flex-wrap gap-1.5">
            {ANOMALY_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setSelectedZoneId(z.id)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  z.id === selectedZoneId
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-white border border-[#D8E4EE] text-[#334E68] hover:border-[#0284C7]'
                }`}
              >
                {z.name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
