import React from 'react';
import { InteractiveFigureBlock } from '../types/book';
import {
  GlobalTemperatureHistoryChart,
  WorldTemperatureAnomalyMap,
} from './visuals/ChapterOneVisuals';
import {
  AdaptationLeversVisual,
  BiomeThresholdsVisual,
  ClimateSpheresVisual,
  ExtremesCausalVisual,
  GhgForcingVisual,
  SeaLevelVisual,
  TempSspVisual,
  WaterSoilCycleVisual,
} from './visuals/ClimateCharts';
import { WorldClimateMap } from './visuals/WorldClimateMap';

interface InteractiveVisualProps {
  figure: InteractiveFigureBlock;
}

export const InteractiveVisualRenderer: React.FC<InteractiveVisualProps> = ({ figure }) => {
  const renderVisual = () => {
    switch (figure.visualId) {
      case 'ch1-global-temp-history':
        return <GlobalTemperatureHistoryChart />;
      case 'ch1-temp-anomaly-map':
        return <WorldTemperatureAnomalyMap />;
      case 'climate-spheres':
        return <ClimateSpheresVisual />;
      case 'ghg-forcing':
        return <GhgForcingVisual />;
      case 'temp-ssp-chart':
        return <TempSspVisual />;
      case 'sea-level-chart':
        return <SeaLevelVisual />;
      case 'water-soil-cycle':
        return <WaterSoilCycleVisual />;
      case 'biome-thresholds':
        return <BiomeThresholdsVisual />;
      case 'extremes-causal':
        return <ExtremesCausalVisual />;
      case 'world-regions-map':
        return <WorldClimateMap />;
      case 'adaptation-levers':
        return <AdaptationLeversVisual />;
      default:
        return null;
    }
  };

  return (
    <figure className="my-10">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {figure.figureNumber}
          </span>
          <h3 className="font-book-serif text-xl font-semibold text-[#0F2942] mt-0.5 text-balance">
            {figure.title}
          </h3>
        </div>
      </div>

      {renderVisual()}

      <figcaption className="mt-2.5 text-xs text-[#526B84] leading-relaxed font-book-sans">
        {figure.caption}
      </figcaption>
    </figure>
  );
};
