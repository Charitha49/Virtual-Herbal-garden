import React, { useState, useEffect } from 'react';
import { PlantExtended } from '../data/plants';
import { GrowthStageType } from '../types';
import { Compass, Info, Droplet } from 'lucide-react';

interface ThreePlantCanvasProps {
  plant: PlantExtended;
  growthStage: GrowthStageType;
}

const SKETCHFAB_MODELS: Record<string, string> = {
  'Tulsi': 'c604e8f52c234f2e9259d895fe028819',
  'Amla': 'db8b1c1c2e474fd7b58fd2951639bcb0',
  'Chamomile': '31df46bbac484e3aa549032d8f321b6d',
  'Aloe Vera': '66c6699e50ab4863989777f920a981dd',
  'Turmeric': '05f6febc74134387901d7bb5aa8d2ffb',
  'Ginger': '4d418dc734de43b8a357138cc1a0781b',
  'Lavender': '7c92205759f24f8fb0a0974d192e2c74',
  'Neem': '03edef8009d942d3a3db6fa64cecbe56',
  'Peppermint': 'f2b2c3e41df0466a94704a64a62e74a9',
  'Ashwagandha': 'dd3b1060c1ac46b483d148caec2c1971',
  'Rosemary': 'd5c0f249ff8a4d13840abf681bb92d29',
  'Ginkgo Biloba': '154005f12e9a40c1b3f41e3fe622d544',
  'Echinacea': '54da597644a048b78531029eefa0ed79',
  'Ginseng': '88b1bf03a6254dc2b56cec4dce3f22f1',
  'Moringa': '948e142458a94735bc3a72a107004322',
  'Garlic': 'c8c0833fd3384876a1e8fa55ed6d32cd',
  'Gotu Kola': 'e2ef43d728f04e24922e6655c8ae4af9',
  'Calendula': '7df93907787244fc87d89ef0eaa9ba46',
  'Valerian': 'bd7886ce0adc4acca1cebec9e7834bbb',
  "St. John's Wort": 'c7d8ea18c0da4c098c81e477c976f8fb',
  'Elderberry': '4f62d6c7893c44a4aa3a36274b36ff82',
  'Milk Thistle': 'e54cc966f1954e20877c5ea60d36affa',
  'Lemon Balm': '804520dd24124193aebe5849794a1ab3',
  'Yarrow': '7b01192b109b41d58683edb47f2e1df8',
  'Hibiscus': '345bc5348efb4b32918672fe8e119202',
  'Dandelion': '62d77049e59a45bda8c93eb451a1f46c',
  'Licorice': 'c0cde9c305bf4145b9cb52437cb635ca',
  'Sage': 'f41f028de9ca4be2b2e85df0820508ae',
  'Thyme': 'f2c0533f2bd247b5adecf6854ae68fab',
  'Fenugreek': '81f3b0e19eff4c6a985e5ddab4eb6559'
};


export default function ThreePlantCanvas({ plant, growthStage }: ThreePlantCanvasProps) {
  const [isWatering, setIsWatering] = useState<boolean>(false);
  const [waterRipples, setWaterRipples] = useState<number[]>([]);

  const modelId = SKETCHFAB_MODELS[plant.common_name] || 'c604e8f52c234f2e9259d895fe028819';
  const isNIH = modelId.startsWith('NIH:');
  const cleanModelId = isNIH ? modelId.replace('NIH:', '') : modelId;

  const iframeSrc = isNIH
    ? `https://3d.nih.gov/entries/${cleanModelId}/embed`
    : `https://sketchfab.com/models/${cleanModelId}/embed?autostart=1&preload=1&ui_controls=1&ui_infos=0&ui_watermark=0&camera=0`;

  // Trigger watering water-droplets animation effect
  const triggerWatering = () => {
    if (isWatering) return;
    setIsWatering(true);
    setWaterRipples([1, 2, 3]);

    setTimeout(() => {
      setIsWatering(false);
      setWaterRipples([]);
    }, 1500);
  };

  return (
    <div 
      className="relative w-full h-full bg-[#FAFAF7] rounded-3xl overflow-hidden border border-[#E8E8E1] flex flex-col group/canvas"
    >
      {/* 3D Model Render Canvas via Responsive Iframe */}
      <div className="w-full flex-grow relative bg-[#F4F4ED] h-full min-h-[250px]">
        <iframe
          id={`sketchfab-${plant.common_name.toLowerCase()}-model`}
          title={`${plant.common_name} (${plant.botanical_name}) 3D Model`}
          src={iframeSrc}
          className="w-full h-full border-none rounded-t-3xl min-h-[250px]"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          referrerPolicy="no-referrer"
        />
        
        {/* Active status overlay */}
        <div className="absolute top-4 left-4 bg-[#2D3321]/95 backdrop-blur-md rounded-full py-1.5 px-3.5 text-white text-[9px] tracking-wider uppercase flex items-center gap-1.5 pointer-events-none shadow-md">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          {isNIH ? 'NIH 3D Active' : 'Sketchfab Active'}
        </div>

        {/* Info panel alert helper */}
        <div className="absolute top-4 right-4 bg-[#FAFAF7]/90 backdrop-blur-md border border-[#E8E8E1] rounded-full p-1.5 shadow-md flex items-center gap-1.5 text-xs text-[#2D3321] transition-opacity opacity-75 hover:opacity-100 cursor-pointer pointer-events-none" title="This is a real-time web 3D model hosted on Sketchfab. Use your pointer to drag, rotate, explore, and pinch to zoom in/out with high fidelity.">
          <Info className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Watering droplet overlay animations */}
      {isWatering && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
          <div className="absolute top-16 text-sky-500 font-mono text-xs font-semibold bg-white/95 backdrop-blur border border-sky-100 rounded-full py-1 px-3 shadow-md animate-bounce flex items-center gap-1.5">
            <Droplet className="w-3.5 h-3.5 text-sky-500 animate-pulse" /> Simulating Watering Care...
          </div>
          {waterRipples.map((ripple) => (
            <div
              key={ripple}
              className="absolute border-2 border-sky-300 rounded-full animate-ping opacity-30"
              style={{
                width: `${ripple * 100}px`,
                height: `${ripple * 50}px`,
                animationDuration: '1.4s',
                transform: 'rotateX(75deg)',
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive Controls Overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-[#FAFAF7]/95 border border-[#E8E8E1] rounded-2xl p-3 shadow-md flex flex-wrap items-center justify-between gap-3 text-[#2D3321] z-10">
        
        {/* Growth Stage Reader indicator tag */}
        <div className="text-[10px] uppercase tracking-wider bg-[#F4F4ED] text-[#2D3321] border border-[#E8E8E1] rounded-full py-1.5 px-3.5 font-medium">
          Sandbox Stage: <strong className="font-semibold text-[#7D9D64]">{growthStage}</strong>
        </div>

        {/* Navigation advice text */}
        <div className="flex items-center gap-3">
          <span className="text-[9px] uppercase tracking-widest text-[#5C634F] italic font-sans font-medium">
            Drag to Rotate • Scroll to Zoom
          </span>
        </div>
      </div>
    </div>
  );
}
