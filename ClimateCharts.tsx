import React, { useState } from 'react';

/* -------------------------------------------------------------------------- */
/* 1. Chapter 2: Climate System 5 Spheres & Ice-Albedo Feedback Simulator     */
/* -------------------------------------------------------------------------- */
export const ClimateSpheresVisual: React.FC = () => {
  const [selectedSphere, setSelectedSphere] = useState<string>('atmosphere');
  const [iceCoverPct, setIceCoverPct] = useState<number>(75);

  const spheres = [
    {
      id: 'atmosphere',
      name: 'Атмосфера',
      role: 'Жылу мен ылғалды тасымалдау, парниктік экран',
      responseTime: 'Сағаттар – апталар',
      keyMetric: '78% N₂, 21% O₂, 419 ppm CO₂',
      detail:
        'Атмосфера күннің қысқа толқынды радиациясын өткізіп, инфрақызыл сәулеленудің бір бөлігін ұстап қалады. Жалпы циркуляция (пассаттар, циклондар) экватордан полюстерге жылу тасымалдайды.',
    },
    {
      id: 'hydrosphere',
      name: 'Гидросфера',
      role: 'Жылу аккумуляторы, көміртек сіңіру, бу айналымы',
      responseTime: 'Айлар – мыңжылдықтар',
      keyMetric: '>90% артық жылуды жинайды',
      detail:
        'Дүниежүзілік мұхит атмосферадан 1000 есе көп жылу сақтай алады. Терең мұхит ағыстары (AMOC) жаһандық климатты ғасырлар бойы реттейді.',
    },
    {
      id: 'cryosphere',
      name: 'Криосфера',
      role: 'Жоғары альбедо айнасы, тұщы су қоры',
      responseTime: 'Жылдар – ғасырлар',
      keyMetric: 'Альбедо: 0,60 – 0,90',
      detail:
        'Полярлық мұз қалқандары мен тау мұздықтары күн радиациясын ғарышқа шағылыстырып, планетаны салқындатады және өзендердің жазғы ағынын реттейді.',
    },
    {
      id: 'biosphere',
      name: 'Биосфера',
      role: 'Фотосинтез, транспирация, биогендік газдар алмасуы',
      responseTime: 'Маусымдар – ғасырлар',
      keyMetric: '~30% антропогендік CO₂ сіңіреді',
      detail:
        'Ормандар, батпақтар мен мұхит фитопланктоны көміртек айналымын басқарып, құрлықтағы ылғал айналымын қолдайды.',
    },
    {
      id: 'lithosphere',
      name: 'Литосфера',
      role: 'Орографиялық кедергі, топырақ гумусы, вулканизм',
      responseTime: 'Мыңжылдықтар – миллиондаған жыл',
      keyMetric: '1 500–2 400 Гт топырақ көміртегі',
      detail:
        'Тау жоталары ауа массаларының қозғалысы мен жауын-шашын таралуын анықтайды, ал топырақ пен шөгінді жыныстар көміртекті ұзақ мерзімге сақтайды.',
    },
  ];

  const active = spheres.find((s) => s.id === selectedSphere) || spheres[0];

  // Physical albedo model for polar ocean/ice grid cell:
  // Ice albedo ~0.80, Open Ocean albedo ~0.07. Incoming solar at high latitude summer ~340 W/m2
  const effectiveAlbedo = (iceCoverPct / 100) * 0.8 + (1 - iceCoverPct / 100) * 0.07;
  const absorbedEnergy = Math.round(340 * (1 - effectiveAlbedo));
  const reflectedEnergy = Math.round(340 * effectiveAlbedo);
  const deltaTemp = ((75 - iceCoverPct) * 0.045).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Sphere Selector & Detail */}
        <div className="lg:col-span-7 bg-white border border-[#D8E4EE] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase mb-3">
              Климат жүйесінің 5 геосферасы
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {spheres.map((sphere) => {
                const isSelected = sphere.id === selectedSphere;
                return (
                  <button
                    key={sphere.id}
                    type="button"
                    onClick={() => setSelectedSphere(sphere.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F2942] text-white'
                        : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
                    }`}
                  >
                    {sphere.name}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-[#E5EEF5] pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h4 className="font-book-serif text-xl font-semibold text-[#0F2942]">
                  {active.name}
                </h4>
                <span className="font-book-mono text-xs text-[#15803D] font-medium">
                  Инерция уақыты: {active.responseTime}
                </span>
              </div>
              <p className="text-sm text-[#334E68] leading-relaxed mb-4">
                {active.detail}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E5EEF5]">
            <div>
              <div className="text-xs text-[#526B84]">Жүйедегі негізгі рөлі</div>
              <div className="text-sm font-semibold text-[#0F2942] mt-0.5">{active.role}</div>
            </div>
            <div>
              <div className="text-xs text-[#526B84]">Сандық сипаттамасы</div>
              <div className="font-book-mono text-sm font-semibold text-[#0284C7] mt-0.5">
                {active.keyMetric}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Ice-Albedo Interactive Simulator */}
        <div className="lg:col-span-5 bg-[#F2F7FB] border border-[#D8E4EE] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold tracking-wider text-[#0F2942] uppercase">
                Мұз–альбедо кері байланысы
              </span>
              <span className="font-book-mono text-xs text-[#0284C7] font-semibold">
                α = {effectiveAlbedo.toFixed(2)}
              </span>
            </div>

            {/* Visual Radiation Bar */}
            <div className="bg-white border border-[#D8E4EE] rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between text-xs text-[#526B84] mb-1.5">
                <span>Мұз жамылғысы: {iceCoverPct}%</span>
                <span>Ашық мұхит: {100 - iceCoverPct}%</span>
              </div>
              <div className="h-6 w-full rounded overflow-hidden flex border border-[#CBD9E6]">
                <div
                  className="bg-[#E0F2FE] transition-all duration-200 flex items-center justify-center text-[11px] font-book-mono text-[#0F2942]"
                  style={{ width: `${iceCoverPct}%` }}
                >
                  {iceCoverPct >= 20 ? 'Мұз' : ''}
                </div>
                <div
                  className="bg-[#0F2942] transition-all duration-200 flex items-center justify-center text-[11px] font-book-mono text-white"
                  style={{ width: `${100 - iceCoverPct}%` }}
                >
                  {100 - iceCoverPct >= 20 ? 'Мұхит' : ''}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-[#E5EEF5]">
                <div>
                  <div className="text-xs text-[#526B84]">Шағылысқан энергия</div>
                  <div className="font-book-mono text-lg font-semibold text-[#0284C7]">
                    {reflectedEnergy} Вт/м²
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#526B84]">Сіңірілген жылу</div>
                  <div className="font-book-mono text-lg font-semibold text-[#B45309]">
                    {absorbedEnergy} Вт/м²
                  </div>
                </div>
              </div>
            </div>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-[#0F2942] mb-1.5">
                <span>Полярлық мұз жамылғысын реттеу:</span>
                <span className="font-book-mono">{iceCoverPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                value={iceCoverPct}
                onChange={(e) => setIceCoverPct(Number(e.target.value))}
                className="w-full accent-[#0284C7] cursor-pointer"
              />
            </label>
          </div>

          <div className="mt-4 pt-3 border-t border-[#D8E4EE] flex items-center justify-between text-xs">
            <span className="text-[#334E68]">Базадан (75%) жергілікті жылыну әсері:</span>
            <span
              className={`font-book-mono font-semibold ${
                Number(deltaTemp) > 0 ? 'text-[#B45309]' : 'text-[#15803D]'
              }`}
            >
              {Number(deltaTemp) >= 0 ? `+${deltaTemp}` : deltaTemp} °C
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Chapter 3: Atmospheric CO2 Curve & Radiative Forcing Breakdown          */
/* -------------------------------------------------------------------------- */
export const GhgForcingVisual: React.FC = () => {
  const [viewTab, setViewTab] = useState<'co2' | 'forcing'>('co2');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const co2Series = [
    { year: 1750, ppm: 278.0, note: 'Индустрияға дейінгі база: ~278 ppm (мұз керндері, IPCC AR6 WGI)' },
    { year: 1850, ppm: 285.0, note: 'Өнеркәсіп революциясының бастапқы кезеңі (мұз керндері, IPCC AR6)' },
    { year: 1900, ppm: 296.0, note: 'Қазба отын жағудың өсуі (Law Dome мұз керндері, IPCC AR6)' },
    { year: 1959, ppm: 316.0, note: 'Мауна-Лоа обсерваториясының алғашқы толық жылдық орташа мәні: 315,98 ppm (NOAA GML)' },
    { year: 1980, ppm: 338.8, note: 'Жаһандық теңіз-беттік орташа мән: 338,80 ppm (NOAA GML)' },
    { year: 2000, ppm: 369.0, note: 'XXI ғасыр басы — жаһандық беттік орташа: 368,97 ppm (NOAA GML)' },
    { year: 2015, ppm: 399.7, note: 'Париж келісімі жылы — жаһандық беттік орташа: 399,65 ppm (NOAA GML)' },
    {
      year: 2023,
      ppm: 420.0,
      note: '2023 ж. жаһандық беттік орташа: 420,0 ppm (WMO Greenhouse Gas Bulletin No. 20, 2024)',
    },
    {
      year: 2024,
      ppm: 423.9,
      note: '2024 ж. жаһандық беттік орташа: 423,9 ± 0,2 ppm (WMO Greenhouse Gas Bulletin No. 21, 2025)',
    },
  ];

  const forcingDrivers = [
    { label: 'CO₂ (Көмірқышқыл газы)', value: 2.16, display: '+2,16 Вт/м²', type: 'positive' },
    { label: 'CH₄ (Метан)', value: 0.54, display: '+0,54 Вт/м²', type: 'positive' },
    { label: 'Озон (O₃, тропосф. + стратосф.)', value: 0.47, display: '+0,47 Вт/м²', type: 'positive' },
    { label: 'Галогенді газдар (CFC, HCFC, HFC, т.б.)', value: 0.41, display: '+0,41 Вт/м²', type: 'positive' },
    { label: 'N₂O (Азот шала тотығы)', value: 0.21, display: '+0,21 Вт/м²', type: 'positive' },
    { label: 'Қар мен мұздағы қара көміртек', value: 0.08, display: '+0,08 Вт/м²', type: 'positive' },
    { label: 'Жер пайдалану мен жер жамылғысы (альбедо)', value: -0.2, display: '−0,2 Вт/м²', type: 'negative' },
    { label: 'Аэрозольдердің жалпы ERF-і (−1,7…−0,4)', value: -1.1, display: '−1,1 Вт/м²', type: 'negative' },
    { label: 'Жалпы антропогендік ERF (+1,96…+3,48)', value: 2.72, display: '+2,72 Вт/м²', type: 'net' },
  ];

  // SVG dimensions for CO2 chart
  const w = 680;
  const h = 276;
  const padL = 62;
  const padR = 24;
  const padT = 20;
  const padB = 52;
  const minYear = 1750;
  const maxYear = 2026;
  const minPpm = 260;
  const maxPpm = 440;

  const getX = (yr: number) => padL + ((yr - minYear) / (maxYear - minYear)) * (w - padL - padR);
  const getY = (ppm: number) => h - padB - ((ppm - minPpm) / (maxPpm - minPpm)) * (h - padT - padB);

  const pathD = co2Series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(pt.year).toFixed(1)} ${getY(pt.ppm).toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${getX(co2Series[co2Series.length - 1].year).toFixed(1)} ${h - padB} L ${getX(
    co2Series[0].year
  ).toFixed(1)} ${h - padB} Z`;

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-3 border-b border-[#E5EEF5]">
        <div className="flex items-center gap-1 p-1 bg-[#EEF4F9] rounded-lg">
          <button
            type="button"
            onClick={() => setViewTab('co2')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewTab === 'co2' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            CO₂ концентрациясы (ppm, 1750–2024 жж.)
          </button>
          <button
            type="button"
            onClick={() => setViewTab('forcing')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewTab === 'forcing' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            Тиімді радиациялық форсинг (ERF, Вт/м², 1750–2019 жж.)
          </button>
        </div>
        <span className="font-book-mono text-xs text-[#526B84]">
          Дереккөздер: WMO No. 20 (2024) & No. 21 (2025) · NOAA GML · IPCC AR6 WGI Ch. 7
        </span>
      </div>

      {viewTab === 'co2' ? (
        <div>
          <div className="w-full overflow-x-auto">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[480px] h-auto select-none">
              {/* Grid lines */}
              {[280, 320, 360, 400, 440].map((val) => {
                const y = getY(val);
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={w - padR}
                      y2={y}
                      stroke={val === 280 ? '#94A3B8' : '#E5EEF5'}
                      strokeDasharray={val === 280 ? '4 4' : undefined}
                      strokeWidth={1}
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#526B84] text-[11px] font-book-mono"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Y-axis label */}
              <text
                x={16}
                y={(padT + (h - padB)) / 2}
                transform={`rotate(-90 16 ${(padT + (h - padB)) / 2})`}
                textAnchor="middle"
                className="fill-[#0F2942] text-[11px] font-semibold"
              >
                CO₂ концентрациясы (ppm)
              </text>

              {/* X-axis ticks */}
              {[1750, 1800, 1850, 1900, 1950, 2000, 2024].map((yr) => (
                <text
                  key={yr}
                  x={getX(yr)}
                  y={h - 26}
                  textAnchor="middle"
                  className="fill-[#526B84] text-[11px] font-book-mono"
                >
                  {yr}
                </text>
              ))}

              {/* X-axis title */}
              <text
                x={(padL + (w - padR)) / 2}
                y={h - 6}
                textAnchor="middle"
                className="fill-[#0F2942] text-[11px] font-semibold"
              >
                Бақылау жылдары (1750–2024 жж.)
              </text>

              {/* Pre-industrial baseline label */}
              <text
                x={padL + 6}
                y={getY(280) - 6}
                className="fill-[#526B84] text-[10px]"
              >
                Индустрияға дейінгі деңгей (~278 ppm, 1750 ж.)
              </text>

              {/* Area and Line */}
              <path d={areaD} fill="#0284C7" fillOpacity={0.1} />
              <path d={pathD} fill="none" stroke="#0F2942" strokeWidth={2.5} strokeLinejoin="round" />

              {/* Points */}
              {co2Series.map((pt, idx) => {
                const cx = getX(pt.year);
                const cy = getY(pt.ppm);
                const isHov = hoveredIdx === idx;
                return (
                  <g
                    key={pt.year}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle cx={cx} cy={cy} r={12} fill="transparent" />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHov ? 6 : 4}
                      fill={pt.year >= 2015 ? '#0284C7' : '#0F2942'}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="mt-3 pt-3 border-t border-[#E5EEF5] flex flex-wrap items-center justify-between gap-2 text-xs">
            {hoveredIdx !== null ? (
              <div className="flex flex-wrap items-center gap-3 text-[#0F2942]">
                <span className="font-book-mono font-semibold text-[#0284C7]">
                  {co2Series[hoveredIdx].year} ж. · {co2Series[hoveredIdx].ppm.toFixed(1).replace('.', ',')} ppm
                </span>
                <span className="text-[#334E68]">{co2Series[hoveredIdx].note}</span>
              </div>
            ) : (
              <span className="text-[#526B84]">
                Нүктелердің үстіне апарып, тиісті жылдағы CO₂ көрсеткішін көріңіз: 2023 ж. — 420,0 ppm (WMO No. 20); 2024 ж. — 423,9 ± 0,2 ppm (WMO No. 21).
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#334E68] pb-2 border-b border-[#E5EEF5]">
            <span className="font-semibold text-[#0F2942]">
              Ось: Тиімді радиациялық форсинг (ERF, Вт/м² · 1750–2019 жж.)
            </span>
            <span className="text-[#526B84]">
              Радиациялық энергия теңгерімінің өлшемі (газ концентрациясы ppm-мен шатастырылмайды)
            </span>
          </div>
          {forcingDrivers.map((item) => {
            const maxAbs = 3.0;
            const widthPct = Math.min(100, (Math.abs(item.value) / maxAbs) * 100);
            const barColor =
              item.type === 'positive'
                ? 'bg-[#C2410C]'
                : item.type === 'negative'
                ? 'bg-[#0284C7]'
                : 'bg-[#0F2942]';
            return (
              <div key={item.label} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs">
                <div className="sm:col-span-5 font-medium text-[#0F2942]">{item.label}</div>
                <div className="sm:col-span-5 flex items-center gap-2">
                  <div className="w-full h-5 bg-[#F2F7FB] rounded overflow-hidden flex items-center">
                    <div
                      className={`h-full ${barColor} rounded-r transition-all duration-300`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right font-book-mono font-semibold text-[#0F2942]">
                  {item.display}
                </div>
              </div>
            );
          })}
          <p className="text-xs text-[#526B84] pt-2 border-t border-[#E5EEF5]">
            Дереккөз: IPCC AR6 WGI (2021), Chapter 7 (Table 7.8) & SPM (1750–2019 жж.). Аэрозольдердің жалпы ERF-і −1,1 Вт/м² (−1,7…−0,4), жер пайдалану альбедосы −0,2 Вт/м² (−0,20), ал барлық антропогендік факторлардың жиынтық ERF-і +2,72 Вт/м² (+1,96…+3,48) құрайды.
          </p>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Chapter 4: Global Temperature Anomaly (1850-2024) + SSP Projections     */
/* -------------------------------------------------------------------------- */
export const TempSspVisual: React.FC = () => {
  const [activeScenarios, setActiveScenarios] = useState<string[]>([
    'SSP1-1.9',
    'SSP2-4.5',
    'SSP5-8.5',
  ]);
  const [selectedYear, setSelectedYear] = useState<number>(2100);

  const historical = [
    { year: 1850, temp: 0.0 },
    { year: 1900, temp: 0.02 },
    { year: 1940, temp: 0.25 },
    { year: 1970, temp: 0.22 },
    { year: 1990, temp: 0.56 },
    { year: 2010, temp: 0.94 },
    { year: 2020, temp: 1.24 },
    { year: 2024, temp: 1.52 },
  ];

  const scenarios: {
    id: string;
    label: string;
    color: string;
    points: { year: number; temp: number }[];
  }[] = [
    {
      id: 'SSP1-1.9',
      label: 'SSP1-1.9 (Париж +1,5 °C)',
      color: '#15803D',
      points: [
        { year: 2024, temp: 1.52 },
        { year: 2040, temp: 1.58 },
        { year: 2060, temp: 1.52 },
        { year: 2080, temp: 1.44 },
        { year: 2100, temp: 1.4 },
      ],
    },
    {
      id: 'SSP1-2.6',
      label: 'SSP1-2.6 (Төмен шығарынды)',
      color: '#0284C7',
      points: [
        { year: 2024, temp: 1.52 },
        { year: 2040, temp: 1.65 },
        { year: 2060, temp: 1.78 },
        { year: 2080, temp: 1.8 },
        { year: 2100, temp: 1.8 },
      ],
    },
    {
      id: 'SSP2-4.5',
      label: 'SSP2-4.5 (Аралық траектория)',
      color: '#D97706',
      points: [
        { year: 2024, temp: 1.52 },
        { year: 2040, temp: 1.78 },
        { year: 2060, temp: 2.15 },
        { year: 2080, temp: 2.48 },
        { year: 2100, temp: 2.7 },
      ],
    },
    {
      id: 'SSP3-7.0',
      label: 'SSP3-7.0 (Жоғары шығарынды)',
      color: '#EA580C',
      points: [
        { year: 2024, temp: 1.52 },
        { year: 2040, temp: 1.85 },
        { year: 2060, temp: 2.42 },
        { year: 2080, temp: 3.05 },
        { year: 2100, temp: 3.6 },
      ],
    },
    {
      id: 'SSP5-8.5',
      label: 'SSP5-8.5 (Экстремалды)',
      color: '#B91C1C',
      points: [
        { year: 2024, temp: 1.52 },
        { year: 2040, temp: 1.95 },
        { year: 2060, temp: 2.75 },
        { year: 2080, temp: 3.65 },
        { year: 2100, temp: 4.4 },
      ],
    },
  ];

  const toggleScenario = (id: string) => {
    setActiveScenarios((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const w = 720;
  const h = 300;
  const padL = 56;
  const padR = 24;
  const padT = 20;
  const padB = 36;
  const minY = 1850;
  const maxY = 2100;
  const minT = -0.2;
  const maxT = 4.8;

  const getX = (yr: number) => padL + ((yr - minY) / (maxY - minY)) * (w - padL - padR);
  const getY = (t: number) => h - padB - ((t - minT) / (maxT - minT)) * (h - padT - padB);

  const histPath = historical
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.year).toFixed(1)} ${getY(p.temp).toFixed(1)}`)
    .join(' ');

  const interpolateTemp = (pts: { year: number; temp: number }[], targetYear: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      if (targetYear >= pts[i].year && targetYear <= pts[i + 1].year) {
        const ratio = (targetYear - pts[i].year) / (pts[i + 1].year - pts[i].year);
        return pts[i].temp + ratio * (pts[i + 1].temp - pts[i].temp);
      }
    }
    return pts[pts.length - 1].temp;
  };

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="flex flex-wrap gap-2">
          {scenarios.map((sc) => {
            const active = activeScenarios.includes(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => toggleScenario(sc.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#F8FAFC] border-[#0F2942] text-[#0F2942]'
                    : 'bg-white border-[#D8E4EE] text-[#64748B] hover:text-[#0F2942]'
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 rounded-xs"
                  style={{ backgroundColor: active ? sc.color : '#CBD5E1' }}
                />
                {sc.id}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#526B84]">Болжам жылы:</span>
          {[2040, 2060, 2080, 2100].map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`px-2.5 py-1 rounded font-book-mono text-xs cursor-pointer ${
                selectedYear === yr
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px] h-auto select-none">
          {[0, 1, 1.5, 2, 3, 4].map((tVal) => {
            const y = getY(tVal);
            const isParis = tVal === 1.5 || tVal === 2;
            return (
              <g key={tVal}>
                <line
                  x1={padL}
                  y1={y}
                  x2={w - padR}
                  y2={y}
                  stroke={isParis ? '#0284C7' : '#E5EEF5'}
                  strokeDasharray={isParis ? '4 4' : undefined}
                  strokeWidth={isParis ? 1.2 : 1}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#526B84] text-[11px] font-book-mono"
                >
                  +{tVal.toFixed(1)}°
                </text>
              </g>
            );
          })}

          {/* Paris 1.5°C annotation */}
          <text x={padL + 8} y={getY(1.5) - 5} className="fill-[#0284C7] text-[10px] font-semibold">
            Париж шегі (+1,5 °C)
          </text>

          {/* 2024 divider */}
          <line
            x1={getX(2024)}
            y1={padT}
            x2={getX(2024)}
            y2={h - padB}
            stroke="#94A3B8"
            strokeDasharray="3 3"
          />
          <text x={getX(2024) - 6} y={padT + 12} textAnchor="end" className="fill-[#526B84] text-[10px]">
            Бақылау (1850–2024)
          </text>
          <text x={getX(2024) + 6} y={padT + 12} className="fill-[#0F2942] text-[10px] font-semibold">
            SSP болжамдары
          </text>

          {/* Selected inspection year line */}
          <line
            x1={getX(selectedYear)}
            y1={padT}
            x2={getX(selectedYear)}
            y2={h - padB}
            stroke="#0F2942"
            strokeOpacity={0.25}
            strokeWidth={1.5}
          />

          {/* X-axis labels */}
          {[1850, 1900, 1950, 2000, 2024, 2050, 2100].map((yr) => (
            <text
              key={yr}
              x={getX(yr)}
              y={h - 10}
              textAnchor="middle"
              className="fill-[#526B84] text-[11px] font-book-mono"
            >
              {yr}
            </text>
          ))}

          {/* Historical line */}
          <path d={histPath} fill="none" stroke="#0F2942" strokeWidth={2.8} strokeLinejoin="round" />

          {/* Scenario lines */}
          {scenarios
            .filter((s) => activeScenarios.includes(s.id))
            .map((sc) => {
              const d = sc.points
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.year).toFixed(1)} ${getY(p.temp).toFixed(1)}`)
                .join(' ');
              const valAtSelected = interpolateTemp(sc.points, selectedYear);
              return (
                <g key={sc.id}>
                  <path d={d} fill="none" stroke={sc.color} strokeWidth={2.5} strokeLinejoin="round" />
                  <circle
                    cx={getX(selectedYear)}
                    cy={getY(valAtSelected)}
                    r={5}
                    fill={sc.color}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                </g>
              );
            })}
        </svg>
      </div>

      {/* Numeric comparison strip for selectedYear */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t border-[#E5EEF5]">
        {scenarios
          .filter((s) => activeScenarios.includes(s.id))
          .map((sc) => {
            const val = interpolateTemp(sc.points, selectedYear);
            return (
              <div key={sc.id} className="bg-[#F8FAFC] border border-[#E5EEF5] rounded-lg px-3 py-2">
                <div className="text-[11px] font-medium text-[#526B84] truncate">{sc.label}</div>
                <div className="font-book-mono text-base font-bold mt-0.5" style={{ color: sc.color }}>
                  +{val.toFixed(2)} °C <span className="text-[11px] font-normal text-[#64748B]">({selectedYear})</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Chapter 5: Sea Level Rise & Contributions                               */
/* -------------------------------------------------------------------------- */
export const SeaLevelVisual: React.FC = () => {
  const [period, setPeriod] = useState<'1901-1971' | '1971-2006' | '2006-2018' | '2013-2023'>('2006-2018');

  const periodsData = {
    '1901-1971': {
      rate: '1,3 мм/жыл',
      totalShift: '+9,1 см (кезең ішінде)',
      components: [
        { name: 'Тау мұздықтары', val: 0.55, color: '#0284C7' },
        { name: 'Термиялық кеңею', val: 0.45, color: '#0F2942' },
        { name: 'Гренландия мұз қалқаны', val: 0.25, color: '#15803D' },
        { name: 'Антарктида мұз қалқаны', val: 0.05, color: '#64748B' },
      ],
      note: 'ХХ ғасырдың алғашқы жартысында мұхит деңгейі баяу көтерілді, негізгі үлес термиялық кеңею мен тау мұздықтарына тиесілі болды.',
    },
    '1971-2006': {
      rate: '1,9 мм/жыл',
      totalShift: '+6,6 см (кезең ішінде)',
      components: [
        { name: 'Термиялық кеңею', val: 0.95, color: '#0F2942' },
        { name: 'Тау мұздықтары', val: 0.55, color: '#0284C7' },
        { name: 'Гренландия мұз қалқаны', val: 0.25, color: '#15803D' },
        { name: 'Антарктида мұз қалқаны', val: 0.15, color: '#64748B' },
      ],
      note: 'Антропогендік жылыну мұхиттың үстіңгі 700 м қабатын қарқынды қыздырып, термиялық кеңею үлесі басым болды.',
    },
    '2006-2018': {
      rate: '3,7 мм/жыл',
      totalShift: '+4,4 см (кезең ішінде)',
      components: [
        { name: 'Термиялық кеңею', val: 1.39, color: '#0F2942' },
        { name: 'Тау мұздықтары', val: 0.74, color: '#0284C7' },
        { name: 'Гренландия мұз қалқаны', val: 0.69, color: '#15803D' },
        { name: 'Антарктида мұз қалқаны', val: 0.37, color: '#64748B' },
      ],
      note: 'Көтерілу қарқыны XX ғасыр басымен салыстырғанда 2,8 есе үдеді; полярлық мұз қалқандарының еруі шешуші факторға айналды.',
    },
    '2013-2023': {
      rate: '4,77 мм/жыл',
      totalShift: '+4,8 см (10 жылда)',
      components: [
        { name: 'Мұз еруі (барлық криосфера)', val: 2.85, color: '#0284C7' },
        { name: 'Термиялық кеңею', val: 1.92, color: '#0F2942' },
      ],
      note: 'WMO спутниктік альтиметриясы бойынша соңғы онжылдықта мұхит деңгейі рекордтық қарқынмен өсуде.',
    },
  };

  const current = periodsData[period];
  const maxRate = 5.0;

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#EEF4F9] rounded-lg">
          {(Object.keys(periodsData) as Array<keyof typeof periodsData>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPeriod(key)}
              className={`px-3 py-1.5 text-xs font-book-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                period === key ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-[#526B84]">Орташа қарқын:</span>
          <span className="font-book-mono text-base font-bold text-[#0284C7]">{current.rate}</span>
        </div>
      </div>

      <div className="space-y-3">
        {current.components.map((comp) => (
          <div key={comp.name} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs">
            <div className="sm:col-span-4 font-medium text-[#0F2942]">{comp.name}</div>
            <div className="sm:col-span-6">
              <div className="w-full h-5 bg-[#F2F7FB] rounded overflow-hidden">
                <div
                  className="h-full rounded-r transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (comp.val / maxRate) * 100)}%`,
                    backgroundColor: comp.color,
                  }}
                />
              </div>
            </div>
            <div className="sm:col-span-2 text-right font-book-mono font-semibold text-[#0F2942]">
              {comp.val.toFixed(2)} мм/жыл
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#F2F7FB] border border-[#D8E4EE] rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#334E68]">{current.note}</span>
        <span className="font-book-mono font-semibold text-[#0F2942] shrink-0">
          {current.totalShift}
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Chapter 6: Water & Soil Cycle Regime Comparison                         */
/* -------------------------------------------------------------------------- */
export const WaterSoilCycleVisual: React.FC = () => {
  const [regime, setRegime] = useState<'baseline' | 'warming2c'>('baseline');

  const metrics =
    regime === 'baseline'
      ? [
          { label: 'Атмосфералық ылғал сыйымдылық', val: '100% (базалық)', pct: 50, tone: 'bg-[#0284C7]' },
          { label: 'Потенциалды эвапотранспирация (ET)', val: 'Қалыпты (P ≈ ET)', pct: 48, tone: 'bg-[#0284C7]' },
          { label: 'Топырақтың тамыр қабаты ылғалдылығы', val: 'Тұрақты баланс', pct: 74, tone: 'bg-[#15803D]' },
          { label: 'Топырақ гумусының минералдану жылдамдығы', val: 'Баяу / теңгерімді', pct: 35, tone: 'bg-[#15803D]' },
          { label: 'Тұздану және жел эрозиясы қаупі', val: 'Төмен–орташа', pct: 28, tone: 'bg-[#64748B]' },
        ]
      : [
          { label: 'Атмосфералық ылғал сыйымдылық', val: '+14% (Клаузиус–Клапейрон)', pct: 78, tone: 'bg-[#D97706]' },
          { label: 'Потенциалды эвапотранспирация (ET)', val: '+18–25% (ET > Жауын)', pct: 84, tone: 'bg-[#B45309]' },
          { label: 'Топырақтың тамыр қабаты ылғалдылығы', val: '−15–30% (Құрғау)', pct: 38, tone: 'bg-[#DC2626]' },
          { label: 'Топырақ гумусының минералдану жылдамдығы', val: '+30% жылдам (CO₂ бөліну)', pct: 75, tone: 'bg-[#B45309]' },
          { label: 'Тұздану және жел эрозиясы қаупі', val: 'Жоғары (аридизация)', pct: 80, tone: 'bg-[#DC2626]' },
        ];

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="flex items-center gap-1 p-1 bg-[#EEF4F9] rounded-lg">
          <button
            type="button"
            onClick={() => setRegime('baseline')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              regime === 'baseline' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            Базалық климаттық режім (XX ғ. ортасы)
          </button>
          <button
            type="button"
            onClick={() => setRegime('warming2c')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              regime === 'warming2c' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            +2,0 °C жылыну сценарийі (Орталық Азия)
          </button>
        </div>
        <span className="text-xs font-medium text-[#526B84]">
          {regime === 'baseline' ? 'Қалыпты ылғал балансы' : 'Атмосфералық шөлдеу қысымы'}
        </span>
      </div>

      <div className="space-y-3.5">
        {metrics.map((m) => (
          <div key={m.label} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs">
            <div className="sm:col-span-5 font-medium text-[#0F2942]">{m.label}</div>
            <div className="sm:col-span-4">
              <div className="w-full h-3.5 bg-[#F2F7FB] rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.tone} transition-all duration-300`}
                  style={{ width: `${m.pct}%` }}
                />
              </div>
            </div>
            <div className="sm:col-span-3 text-right font-book-mono font-semibold text-[#0F2942]">
              {m.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Chapter 7: Ecosystem Threshold Matrix (+1.1 to +3.0 C)                  */
/* -------------------------------------------------------------------------- */
export const BiomeThresholdsVisual: React.FC = () => {
  const [warmingLevel, setWarmingLevel] = useState<'1.1' | '1.5' | '2.0' | '3.0'>('1.5');

  const data: Record<
    '1.1' | '1.5' | '2.0' | '3.0',
    {
      ecosystem: string;
      status: string;
      statusColor: string;
      impact: string;
    }[]
  > = {
    '1.1': [
      { ecosystem: 'Жылы сулы маржан рифтері', status: 'Жоғары күйзеліс', statusColor: 'text-[#B45309]', impact: 'Маусымдық ағару оқиғалары жиіледі (2016–2024).' },
      { ecosystem: 'Бореалдық тайга ормандары', status: 'Орташа тәуекел', statusColor: 'text-[#D97706]', impact: 'Зиянкестер көбейіп, өрт маусымы 2–3 аптаға ұзарды.' },
      { ecosystem: 'Арктика тундрасы', status: 'Жоғары тәуекел', statusColor: 'text-[#B45309]', impact: 'Бұталардың солтүстікке жылжуы, мәңгі тоң шөгуі басталды.' },
      { ecosystem: 'Орталық Азия даласы', status: 'Орташа тәуекел', statusColor: 'text-[#D97706]', impact: 'Көктемгі эфемероидтар кезеңі қысқаруда.' },
      { ecosystem: 'Тұщы су көлдері мен өзендер', status: 'Орташа тәуекел', statusColor: 'text-[#D97706]', impact: 'Мұз жамылғысы ерте еріп, эвтрофикация артуда.' },
    ],
    '1.5': [
      { ecosystem: 'Жылы сулы маржан рифтері', status: 'Өте жоғары (70–90% жойылу)', statusColor: 'text-[#DC2626]', impact: 'Рифтердің басым бөлігі қалпына келмейтін ағаруға ұшырайды.' },
      { ecosystem: 'Бореалдық тайга ормандары', status: 'Жоғары тәуекел', statusColor: 'text-[#B45309]', impact: 'Қылқанды ормандар өрт пен қуаңшылықтан сирейді.' },
      { ecosystem: 'Арктика тундрасы', status: 'Жоғары тәуекел', statusColor: 'text-[#B45309]', impact: 'Солтүстік бұғысы мен ақ аю ареалы күрт тарылады.' },
      { ecosystem: 'Орталық Азия даласы', status: 'Жоғары тәуекел', statusColor: 'text-[#B45309]', impact: 'Жайылым өнімділігі төмендеп, шөлейттену шекарасы жылжиды.' },
      { ecosystem: 'Тұщы су көлдері мен өзендер', status: 'Жоғары тәуекел', statusColor: 'text-[#B45309]', impact: 'Салқын сулы балық түрлерінің тіршілік ортасы азаяды.' },
    ],
    '2.0': [
      { ecosystem: 'Жылы сулы маржан рифтері', status: 'Сыни (>99% жойылу)', statusColor: 'text-[#991B1B]', impact: 'Жаһандық риф экожүйелері іс жүзінде толық күйрейді.' },
      { ecosystem: 'Бореалдық тайга ормандары', status: 'Өте жоғары тәуекел', statusColor: 'text-[#DC2626]', impact: 'Кейбір аймақтарда орман көміртек жұтқыштан көміртек көзіне айналады.' },
      { ecosystem: 'Арктика тундрасы', status: 'Өте жоғары тәуекел', statusColor: 'text-[#DC2626]', impact: 'Жазғы мұзсыз Арктика жиілеп, экожүйелік тізбек үзіледі.' },
      { ecosystem: 'Орталық Азия даласы', status: 'Өте жоғары тәуекел', statusColor: 'text-[#DC2626]', impact: 'Аридизация күшейіп, эндемик түрлер 18–25% жойылу қаупінде.' },
      { ecosystem: 'Тұщы су көлдері мен өзендер', status: 'Өте жоғары тәуекел', statusColor: 'text-[#DC2626]', impact: 'Жазғы өзен ағыны тау мұздықтары есебінен азаяды.' },
    ],
    '3.0': [
      { ecosystem: 'Жылы сулы маржан рифтері', status: 'Толық экожүйелік күйреу', statusColor: 'text-[#991B1B]', impact: 'Карбонатты риф құрылымдары мұхит қышқылдануынан ериді.' },
      { ecosystem: 'Бореалдық тайга ормандары', status: 'Бетбұрыс нүктесі (Tipping Point)', statusColor: 'text-[#991B1B]', impact: 'Массивті құрғау, өрт және Амазонияда саваннизация қаупі.' },
      { ecosystem: 'Арктика тундрасы', status: 'Түбегейлі трансформация', statusColor: 'text-[#991B1B]', impact: 'Мәңгі тоңның ауқымды еруі, метан бөлінуі, тундраның жойылуы.' },
      { ecosystem: 'Орталық Азия даласы', status: 'Шөлге айналу қаупі', statusColor: 'text-[#991B1B]', impact: 'Дала биомы шөлейтке ауысып, су экожүйелері тартылады.' },
      { ecosystem: 'Тұщы су көлдері мен өзендер', status: 'Сыни дағдарыс', statusColor: 'text-[#991B1B]', impact: 'Тұрақты гипоксия, түрлердің жаппай жоғалуы.' },
    ],
  };

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="text-xs font-semibold text-[#0F2942] uppercase tracking-wider">
          Жылыну шегін таңдау (1850–1900 базасына қатысты):
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#EEF4F9] rounded-lg">
          {(['1.1', '1.5', '2.0', '3.0'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setWarmingLevel(lvl)}
              className={`px-3 py-1.5 font-book-mono text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                warmingLevel === lvl ? 'bg-[#0F2942] text-white' : 'text-[#526B84] hover:text-[#0F2942]'
              }`}
            >
              +{lvl.replace('.', ',')} °C
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#E5EEF5]">
        {data[warmingLevel].map((row) => (
          <div key={row.ecosystem} className="py-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-start text-sm">
            <div className="md:col-span-4 font-semibold text-[#0F2942]">{row.ecosystem}</div>
            <div className={`md:col-span-3 font-semibold text-xs pt-0.5 ${row.statusColor}`}>
              {row.status}
            </div>
            <div className="md:col-span-5 text-xs text-[#334E68] leading-relaxed">{row.impact}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. Chapter 8: Extreme Climate Events Causal Explorer                       */
/* -------------------------------------------------------------------------- */
export const ExtremesCausalVisual: React.FC = () => {
  const [selected, setSelected] = useState<'drought' | 'flood' | 'wildfire'>('drought');

  const events = {
    drought: {
      title: 'Құрғақшылық (метеорологиялық, гидрологиялық, экологиялық)',
      driver: 'Антициклондық блоктау, «жылу күмбездері» және эвапотранспирацияның күрт өсуі',
      cascade: [
        'Топырақ ылғалдылығының сарқылуы және өсімдіктердің су тапшылығына ұшырауы',
        'Өзен ағынының төмендеуі, су температурасының өсуі және балықтардың тұншығуы',
        'Жайылым экожүйелерінің өнімділігі төмендеп, жел эрозиясы мен шаңды дауылдардың жиілеуі',
      ],
      caseStudy:
        'Амазониядағы 2023–2024 жж. тарихи құрғақшылық және 2021 ж. Маңғыстау мен Қызылорда өңірлеріндегі қатты қуаңшылық.',
    },
    flood: {
      title: 'Экстремалды су тасқыны және сел құбылыстары',
      driver: 'Атмосфера ылғалдылығының (+7%/°C) артуы, қарқынды нөсерлер, қардың шұғыл еруі',
      cascade: [
        'Топырақтың беткі құнарлы қабатының шайылуы және жағалау эрозиясы',
        'Ластаушы заттардың (ауыр металдар, мұнай, тыңайтқыштар) өзен-көлдерге түсуі',
        'Биік таулы аймақтарда мореналық көлдердің жарылып, жойқын сел ағындарының қалыптасуы',
      ],
      caseStudy:
        '2022 ж. Пәкістандағы муссондық су басу және 2024 ж. көктемде Қазақстанның батыс пен солтүстік облыстарындағы ірі су тасқыны.',
    },
    wildfire: {
      title: 'Мега-орман өрттері және дала өрттері',
      driver: 'Аптап толқындар, ауаның салыстырмалы ылғалдылығының төмендеуі және құрғақ найзағайлар',
      cascade: [
        'Ағаш қоры мен микрофаунаның жаппай жойылуы, биоалуантүрліліктің кемуі',
        'Орасан көлемдегі CO₂ мен қара күйе аэрозольдерінің атмосфераға шығарылуы',
        'Топырақтың гидрофобты болуы және кейінгі жаңбырларда лайлы селдердің түзілуі',
      ],
      caseStudy:
        '2023 ж. Канадада 15+ млн га орманның жануы және 2023 ж. маусымда Абай облысындағы «Семей орманы» өрті.',
    },
  };

  const current = events[selected];

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-5">
      <div className="flex flex-wrap gap-2 pb-3 border-b border-[#E5EEF5]">
        <button
          type="button"
          onClick={() => setSelected('drought')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            selected === 'drought' ? 'bg-[#0F2942] text-white' : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
          }`}
        >
          Құрғақшылық
        </button>
        <button
          type="button"
          onClick={() => setSelected('flood')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            selected === 'flood' ? 'bg-[#0F2942] text-white' : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
          }`}
        >
          Су тасқыны және сел
        </button>
        <button
          type="button"
          onClick={() => setSelected('wildfire')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            selected === 'wildfire' ? 'bg-[#0F2942] text-white' : 'bg-[#EEF4F9] text-[#0F2942] hover:bg-[#DCE9F5]'
          }`}
        >
          Орман өрттері
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-book-serif text-lg font-semibold text-[#0F2942]">{current.title}</h4>
          <p className="text-xs text-[#0284C7] font-medium mt-1">Физикалық қозғаушы күш: {current.driver}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {current.cascade.map((step, idx) => (
            <div key={idx} className="bg-[#F8FAFC] border border-[#E5EEF5] rounded-lg p-3.5">
              <div className="font-book-mono text-[11px] font-semibold text-[#526B84] mb-1">
                0{idx + 1}. Экологиялық салдар
              </div>
              <p className="text-xs text-[#1E3A5F] leading-relaxed">{step}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#F2F7FB] border border-[#D8E4EE] rounded-lg px-4 py-3 text-xs text-[#0F2942]">
          <span className="font-semibold">Нақты географиялық мысал: </span>
          {current.caseStudy}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. Chapter 10: Adaptation & Mitigation Levers Explorer                     */
/* -------------------------------------------------------------------------- */
export const AdaptationLeversVisual: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'mitigation' | 'adaptation'>('all');

  const levers = [
    {
      name: 'Күн және жел энергетикасына көшу',
      category: 'mitigation' as const,
      catLabel: 'Митигация',
      potential: 'Жоғары (жыл сайын ~4–8 Гт CO₂-экв)',
      ecoBenefit: 'Көмір мен мазуттан болатын ауа ластануын және қышқыл жауындарды жояды.',
      kzContext: 'Оңтүстік және Батыс Қазақстанда жел/күн парктерін дамыту және көмір ЖЭС-терін алмастыру.',
    },
    {
      name: 'Батпақтар мен өзен жайылмаларын қалпына келтіру (EbA)',
      category: 'adaptation' as const,
      catLabel: 'Экожүйелік бейімделу',
      potential: 'Орташа–жоғары (су реттеу + көміртек сақтау)',
      ecoBenefit: 'Көктемгі су тасқыны толқынын бәсеңдетеді, сулы-батпақты құстар мен балықтар мекенін сақтайды.',
      kzContext: 'Іле атырауы, Тенгиз–Қорғалжын көлдер жүйесі және Жайық жайылмаларын қорғау.',
    },
    {
      name: 'Агроорманмелиорация және Арал маңын сексеуілдендіру',
      category: 'adaptation' as const,
      catLabel: 'Экожүйелік бейімделу',
      potential: 'Жергілікті климатты тұрақтандыру',
      ecoBenefit: 'Топырақ эрозиясын, тұзды-шаңды дауылдарды тежейді және микроклимат ылғалдылығын арттырады.',
      kzContext: 'Арал теңізінің құрғаған табанына 1,1+ млн га сексеуіл егу бағдарламасы.',
    },
    {
      name: 'Тамшылатып суару және суармалы жерлерді цифрландыру',
      category: 'adaptation' as const,
      catLabel: 'Бейімделу',
      potential: 'Суды 30–50% үнемдеу',
      ecoBenefit: 'Өзендердегі экологиялық ағынды сақтайды, топырақтың қайталама тұздануын болдырмайды.',
      kzContext: 'Сырдария және Іле бассейндеріндегі суармалы егіншілікті жаңғырту.',
    },
    {
      name: 'Ормандарды қорғау және орман алқаптарын ұлғайту',
      category: 'mitigation' as const,
      catLabel: 'Митигация + Бейімделу',
      potential: 'Жаһандық деңгейде ~4–6 Гт CO₂/жыл',
      ecoBenefit: 'Көміртек жұтқыш қызметін атқарады, биоалуантүрлілікті және топырақ су теңгерімін қорғайды.',
      kzContext: '«Семей орманы» мен таулы ормандарды қалпына келтіру, 2 млрд ағаш отырғызу бағдарламасы.',
    },
  ];

  const visible = levers.filter((l) => filter === 'all' || l.category === filter);

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EEF5]">
        <div className="flex items-center gap-1 p-1 bg-[#EEF4F9] rounded-lg">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              filter === 'all' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            Барлық шешімдер
          </button>
          <button
            type="button"
            onClick={() => setFilter('mitigation')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              filter === 'mitigation' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            Митигация (Себепті азайту)
          </button>
          <button
            type="button"
            onClick={() => setFilter('adaptation')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              filter === 'adaptation' ? 'bg-white text-[#0F2942] shadow-xs' : 'text-[#526B84] hover:text-[#0F2942]'
            }`}
          >
            Экожүйелік бейімделу
          </button>
        </div>
        <span className="font-book-mono text-xs text-[#526B84]">
          Көрсетілгені: {visible.length}
        </span>
      </div>

      <div className="divide-y divide-[#E5EEF5]">
        {visible.map((item) => (
          <div key={item.name} className="py-3.5 space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-sm text-[#0F2942]">{item.name}</h4>
              <span className="text-xs font-book-mono text-[#15803D] font-medium">
                {item.catLabel} · {item.potential}
              </span>
            </div>
            <p className="text-xs text-[#334E68] leading-relaxed">
              <span className="font-semibold text-[#0F2942]">Экологиялық тиімділігі: </span>
              {item.ecoBenefit}
            </p>
            <p className="text-xs text-[#0284C7] leading-relaxed">
              <span className="font-semibold">Қазақстан контексті: </span>
              {item.kzContext}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
