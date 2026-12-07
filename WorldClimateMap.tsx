import React, { useState } from 'react';

interface RegionInfo {
  id: string;
  name: string;
  x: number;
  y: number;
  warmingRate: string;
  primaryThreat: string;
  ecosystems: string;
  facts: string;
  color: string;
}

const WORLD_REGIONS: RegionInfo[] = [
  {
    id: 'arctic',
    name: 'Арктика',
    x: 410,
    y: 48,
    warmingRate: '3–4× жаһандық орташадан жылдам',
    primaryThreat: 'Теңіз мұзының еруі, мәңгі тоң деградациясы',
    ecosystems: 'Арктика тундрасы, криосфера, теңіз сүтқоректілері',
    facts:
      '1979 жылдан бері қыркүйек айындағы теңіз мұзының ауданы шамамен 40%-дан астам қысқарды. Мәңгі тоң еруі қосымша CH₄ пен CO₂ бөледі.',
    color: '#0284C7',
  },
  {
    id: 'central-asia',
    name: 'Орталық Азия және Қазақстан',
    x: 528,
    y: 132,
    warmingRate: '+0,32 °C / 10 жыл (1,6–1,8×)',
    primaryThreat: 'Тау мұздықтарының шегінуі, аридизация, су тапшылығы',
    ecosystems: 'Тянь-Шань мұздықтары, дала, Арал–Сырдария, Балқаш',
    facts:
      'Тұйықсу мұздығы 1957 жылдан бері көлемінің ~40%-ын жоғалтты. Арал теңізінің құрғауы мен Каспий деңгейінің төмендеуі экологиялық күйзелісті үдетуде.',
    color: '#15803D',
  },
  {
    id: 'mediterranean',
    name: 'Жерорта теңізі және Оңтүстік Еуропа',
    x: 405,
    y: 134,
    warmingRate: 'Жаһандық орташадан ~20% жылдам',
    primaryThreat: 'Аптап толқындар, мега-орман өрттері, қуаңшылық',
    ecosystems: 'Маквис, орман экожүйелері, жағалау сулары',
    facts:
      'IPCC бұл өңірді «климаттық ыстық нүкте» деп жіктейді: +2 °C кезінде жазғы жауын-шашын 10–20%-ға азаюы мүмкін.',
    color: '#D97706',
  },
  {
    id: 'sahel',
    name: 'Сахель және Африка мүйізі',
    x: 412,
    y: 198,
    warmingRate: '+1,5 °C шегіне жақын, тұрақсыз жауын',
    primaryThreat: 'Шөлдену, көпжылдық құрғақшылық, су тапшылығы',
    ecosystems: 'Саванна, жайылым экожүйелері, Чад көлі бассейні',
    facts:
      '2020–2023 жж. Шығыс Африкада 5 жаңбыр маусымы қатарынан сәтсіз болып, миллиондаған гектар жайылым деградацияға ұшырады.',
    color: '#B45309',
  },
  {
    id: 'amazon',
    name: 'Амазония бассейні',
    x: 222,
    y: 230,
    warmingRate: '+1,2–1,5 °C, құрғақ маусым ұзаруда',
    primaryThreat: 'Саваннизация бетбұрыс нүктесі, орман өрттері',
    ecosystems: 'Тропикалық жаңбыр ормандары, өзен экожүйелері',
    facts:
      '2023–2024 жж. тарихи құрғақшылық кезінде Риу-Негру өзені 120 жылдық минимумға түсті. Орман кесу + жылыну көміртек жұтқышты әлсіретуде.',
    color: '#15803D',
  },
  {
    id: 'se-asia',
    name: 'Оңтүстік және Оңт.-Шығыс Азия',
    x: 598,
    y: 192,
    warmingRate: 'Ылғалды аптап индекс өсуі, +4,5 мм/жыл теңіз өсуі',
    primaryThreat: 'Муссондық су тасқыны, тропикалық циклондар, дельта тұздануы',
    ecosystems: 'Мангр ормандары, Меконг және Ганг–Брахмапутра дельтасы',
    facts:
      '2022 ж. Пәкістан аумағының үштен бірі су астында қалды; теңіз деңгейінің көтерілуі күріш егілетін өзен атырауларын тұздандыруда.',
    color: '#0284C7',
  },
  {
    id: 'pacific-islands',
    name: 'Тынық мұхиты аралдары мен Үлкен Тосқауыл рифі',
    x: 685,
    y: 268,
    warmingRate: 'Теңіз деңгейі өсімі +4,7 мм/жыл, теңіз аптабы',
    primaryThreat: 'Атоллдардың су басуы, маржандардың жаппай ағаруы',
    ecosystems: 'Маржан рифтері, шағын арал экожүйелері',
    facts:
      'Үлкен Тосқауыл рифінде 2016–2024 жж. аралығында бес рет жаппай ағару тіркелді. Тувалу мен Кирибати тұщы су линзалары тұздануда.',
    color: '#DC2626',
  },
];

export const WorldClimateMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('central-asia');
  const activeRegion = WORLD_REGIONS.find((r) => r.id === selectedId) || WORLD_REGIONS[1];

  return (
    <div className="bg-white border border-[#D8E4EE] rounded-xl p-5 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Stylized Scientific World Map SVG */}
        <div className="lg:col-span-7 bg-[#EEF5FB] border border-[#D8E4EE] rounded-xl p-3 relative overflow-hidden">
          <svg viewBox="0 0 800 380" className="w-full h-auto select-none">
            {/* Latitude grid */}
            <line x1="0" y1="70" x2="800" y2="70" stroke="#CBD9E6" strokeDasharray="3 3" strokeWidth={0.8} />
            <line x1="0" y1="190" x2="800" y2="190" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={0.9} />
            <line x1="0" y1="310" x2="800" y2="310" stroke="#CBD9E6" strokeDasharray="3 3" strokeWidth={0.8} />
            <text x="12" y="185" className="fill-[#64748B] text-[10px] font-book-mono">ЭКВАТОР 0°</text>

            {/* Simplified stylized continental silhouettes */}
            {/* North America */}
            <path
              d="M 85,78 L 165,58 L 235,72 L 222,124 L 185,155 L 156,178 L 136,160 L 106,125 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* Greenland */}
            <path
              d="M 255,34 L 315,28 L 325,65 L 278,76 Z"
              fill="#E8F1F8"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* South America */}
            <path
              d="M 185,192 L 245,198 L 278,238 L 244,312 L 210,336 L 192,265 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* Europe */}
            <path
              d="M 365,68 L 448,58 L 465,112 L 420,132 L 368,124 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* Africa */}
            <path
              d="M 362,148 L 438,148 L 472,195 L 445,278 L 408,308 L 382,250 L 352,190 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* Asia */}
            <path
              d="M 465,60 L 665,58 L 710,98 L 658,158 L 620,205 L 575,205 L 542,175 L 482,165 L 458,118 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />
            {/* Australia & Pacific Islands */}
            <path
              d="M 615,258 L 692,255 L 705,305 L 642,315 L 610,288 Z"
              fill="#D9E6F2"
              stroke="#B8CCE0"
              strokeWidth={1.2}
            />

            {/* Interactive Region Markers */}
            {WORLD_REGIONS.map((region) => {
              const isSelected = region.id === selectedId;
              return (
                <g
                  key={region.id}
                  onClick={() => setSelectedId(region.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={region.x}
                      cy={region.y}
                      r={18}
                      fill={region.color}
                      fillOpacity={0.18}
                      stroke={region.color}
                      strokeWidth={1.5}
                    />
                  )}
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r={isSelected ? 8 : 6}
                    fill={region.color}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                  <text
                    x={region.x}
                    y={region.y + 20}
                    textAnchor="middle"
                    className={`text-[10px] font-semibold ${
                      isSelected ? 'fill-[#0F2942]' : 'fill-[#334E68]'
                    }`}
                  >
                    {region.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Region Profile Card */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#D8E4EE] rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              Таңдалған макроөңір профилі
            </div>
            <h4 className="font-book-serif text-xl font-bold text-[#0F2942]">
              {activeRegion.name}
            </h4>

            <div className="space-y-2.5 pt-2 border-t border-[#E5EEF5] text-xs">
              <div>
                <span className="text-[#526B84] block">Жылыну және климаттық үрдіс:</span>
                <span className="font-book-mono font-semibold text-[#0F2942]">
                  {activeRegion.warmingRate}
                </span>
              </div>
              <div>
                <span className="text-[#526B84] block">Басым қауіптер:</span>
                <span className="font-semibold text-[#B45309]">{activeRegion.primaryThreat}</span>
              </div>
              <div>
                <span className="text-[#526B84] block">Осал экожүйелер:</span>
                <span className="font-medium text-[#15803D]">{activeRegion.ecosystems}</span>
              </div>
              <div className="pt-2 border-t border-[#E5EEF5]">
                <span className="text-[#526B84] block mb-1">Эмпирикалық деректер:</span>
                <p className="text-[#1E3A5F] leading-relaxed">{activeRegion.facts}</p>
              </div>
            </div>
          </div>

          {/* Quick Region Buttons */}
          <div className="pt-4 mt-4 border-t border-[#E5EEF5] flex flex-wrap gap-1.5">
            {WORLD_REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  r.id === selectedId
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-white border border-[#D8E4EE] text-[#334E68] hover:border-[#0284C7]'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
