import React, { useState } from 'react';
import { UserSession, UserPlant, GrowthStageType } from '../types';
import { MEDICINAL_PLANTS, PlantExtended } from '../data/plants';
import ThreePlantCanvas from './ThreePlantCanvas';
import { Sprout, Trash2, Award, Calendar, BookOpen, Plus, Sparkles, Droplet, Check } from 'lucide-react';

interface StageWaterExplanation {
  doing: string;
  nextStageName: string;
  nextStage: string;
}

const STAGE_EXPLANATIONS: Record<GrowthStageType, StageWaterExplanation> = {
  'Seed': {
    doing: "Initiates critical soil imbibition. Moisture softens the seed coat, activating cellular hydrolytic enzymes that mobilize proteins to break dormancy and trigger the radicle (young root) sprout to anchor downwards.",
    nextStageName: "Sprout",
    nextStage: "In the upcoming Sprout step, the hypocotyl stem loops upward to lift embryonic leaves above ground to meet ambient light."
  },
  'Sprout': {
    doing: "Provides essential hydraulic turgor pressure. This hydrates tender cell vacuoles so they expand, giving the thin stem strength to stand erect against gravity and search for direct light rays.",
    nextStageName: "Seedling",
    nextStage: "In the upcoming Seedling step, true species-specific leaves unfold, starting complex biochemical production of basic botanical defense compounds."
  },
  'Seedling': {
    doing: "Aids root elongation and nutrient synthesis. Keeps the rapid growing taproot and root hairs adequately hydrated so they can easily transport soil Nitrogen, Phosphorus, and Potassium into the leafy nodes.",
    nextStageName: "Vegetative",
    nextStage: "In the upcoming Vegetative step, the plant grows multiple nodes, thickening stems, and spreading a rich leafy canopy for massive solar absorption."
  },
  'Vegetative': {
    doing: "Feeds the heavy transpiration steam. Moving large volumes of water from root to stomata aids leaf cooling and supplies raw hydrogen atoms to drive intense light-harvesting photosynthesis.",
    nextStageName: "Flowering",
    nextStage: "In the upcoming Flowering step, growth shifts to reproduction, forming complex oil-producing floral buds saturated with natural defensive properties."
  },
  'Flowering': {
    doing: "Safeguards flowers against moisture stress. Water nourishes blossom nectar, prevents early petal dehydration, and maximizes bio-availability of precious therapeutic active alkaloids, glycosides, and oils.",
    nextStageName: "Mature",
    nextStage: "In the upcoming Mature step, biometric growth is complete. The specimen attains absolute chemical density, optimizing standard oils for final traditional preparations."
  },
  'Mature': {
    doing: "Maintains optimal hydration to prevent premature leaf drying. Promotes steady sap circulation keeping clinical foliage fresh, juicy, and structurally packed with therapeutic essence.",
    nextStageName: "Harvest Ready",
    nextStage: "With peak maturity reached, the specimen is certified ready! You can harvest designated elements (leaves, rhizomes, petals) for standard traditional drying and compounding."
  }
};

const getStageIndex = (stage: GrowthStageType): number => {
  const order: GrowthStageType[] = ['Seed', 'Sprout', 'Seedling', 'Vegetative', 'Flowering', 'Mature'];
  return order.indexOf(stage);
};

interface MyGardenProps {
  session: UserSession;
  updateSession: (updatedSession: UserSession) => void;
}

export default function MyGarden({ session, updateSession }: MyGardenProps) {
  const [selectedPlantTab, setSelectedPlantTab] = useState<UserPlant | null>(session.myGarden[0] || null);
  const [isPlantingNew, setIsPlantingNew] = useState<boolean>(false);
  const [newPlantName, setNewPlantName] = useState<string>('Tulsi');
  const [newPlantNotes, setNewPlantNotes] = useState<string>('');
  const [showWaterFeedback, setShowWaterFeedback] = useState<boolean>(false);

  // Plant selection options
  const plantOptions = MEDICINAL_PLANTS;

  // Start planting a new seed
  const handlePlantSeed = (e: React.FormEvent) => {
    e.preventDefault();

    const newPlot: UserPlant = {
      id: `plot-${Date.now()}`,
      plantCommonName: newPlantName,
      plantedAt: new Date().toISOString(),
      wateredAt: new Date().toISOString(),
      growthProgress: 5, // Starts at seed phase
      growthStage: 'Seed',
      notes: newPlantNotes || 'Sown with organic compost.'
    };

    const updatedPlots = [...session.myGarden, newPlot];
    const updatedUser: UserSession = {
      ...session,
      myGarden: updatedPlots
    };

    updateSession(updatedUser);
    setSelectedPlantTab(newPlot);
    setIsPlantingNew(false);
    setNewPlantNotes('');
  };

  // Water a plant & increase its growth progress slightly
  const handleWaterPlantOnPlot = (plotId: string) => {
    const updatedPlots = session.myGarden.map((plot) => {
      if (plot.id !== plotId) return plot;

      const increment = Math.floor(Math.random() * 15) + 10; // Increments 10-25%
      const newProgress = Math.min(100, plot.growthProgress + increment);
      
      // Determine new stage based on progress
      let newStage: GrowthStageType = 'Seed';
      if (newProgress >= 100) newStage = 'Mature';
      else if (newProgress >= 80) newStage = 'Flowering';
      else if (newProgress >= 50) newStage = 'Vegetative';
      else if (newProgress >= 25) newStage = 'Seedling';
      else if (newProgress >= 10) newStage = 'Sprout';

      return {
        ...plot,
        wateredAt: new Date().toISOString(),
        growthProgress: newProgress,
        growthStage: newStage
      };
    });

    const updatedUser: UserSession = {
      ...session,
      myGarden: updatedPlots
    };

    updateSession(updatedUser);

    // Sync selected tab reference
    const freshlyWatered = updatedPlots.find((p) => p.id === plotId);
    if (freshlyWatered) {
      setSelectedPlantTab(freshlyWatered);
    }

    // Set feedback visual trigger
    setShowWaterFeedback(true);
  };

  React.useEffect(() => {
    if (showWaterFeedback) {
      const timer = setTimeout(() => {
        setShowWaterFeedback(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showWaterFeedback]);

  // Delete/harvest a plot
  const handleUprootPlot = (plotId: string) => {
    const filteredPlots = session.myGarden.filter((plot) => plot.id !== plotId);
    const updatedUser: UserSession = {
      ...session,
      myGarden: filteredPlots
    };
    updateSession(updatedUser);
    setSelectedPlantTab(filteredPlots[0] || null);
  };

  // Find detailed specifications for selected plant in plot
  const activePlantDetails: PlantExtended | undefined = selectedPlantTab
    ? MEDICINAL_PLANTS.find((p) => p.common_name.toLowerCase() === selectedPlantTab.plantCommonName.toLowerCase())
    : undefined;

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6" id="my-garden-view">
      
      {/* Banner Card displaying User Rank */}
      <div className="bg-[#FDFDFB] border border-[#E8E8E1] rounded-3xl p-6 mb-8 flex flex-col md:flex-row gap-6 justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#F4F4ED] rounded-xl flex items-center justify-center text-2xl text-[#2D3321] border border-[#E8E8E1] shadow-sm">
            🌳
          </div>
          <div>
            <h3 className="text-xl font-serif text-[#2D3321]">
              {session.username}'s Botanical Sanctuary
            </h3>
            <span className="text-[10px] uppercase tracking-wider text-[#5C634F] block font-semibold mt-1">
              Rank: Sage Herbal Cultivator • {session.myGarden.length} Sown Seeds
            </span>
          </div>
        </div>

        <button
          id="toggle-plant-seed-form"
          onClick={() => setIsPlantingNew(true)}
          className="cursor-pointer bg-[#2D3321] hover:opacity-90 text-white rounded-full py-2.5 px-6 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" />
          Plant New Seed
        </button>
      </div>

      {isPlantingNew ? (
        // A. Form screen to plant a new seed
        <div className="bg-[#FDFDFB] border border-[#E8E8E1] rounded-3xl p-6 shadow-sm max-w-lg mx-auto mb-8 animate-fade-in">
          <h4 className="text-lg font-serif text-[#2D3321] mb-1">
            Sow a New Medicinal Seed
          </h4>
          <p className="text-xs text-[#5C634F] mb-6 font-sans">
            Prepare the container, mix nutritious soil, and carefully position your selected botanical seed.
          </p>

          <form onSubmit={handlePlantSeed} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#5C634F] font-semibold mb-1.5">
                Select Herb Variant
              </label>
              <select
                id="seed-type-select"
                value={newPlantName}
                onChange={(e) => setNewPlantName(e.target.value)}
                className="w-full bg-[#F4F4ED] text-[#2D3321] border-none rounded-xl py-2.5 px-4 text-xs outline-none focus:ring-1 focus:ring-[#7D9D64] focus:bg-white transition-all"
              >
                {plantOptions.map((opt) => (
                  <option key={opt.common_name} value={opt.common_name}>
                    {opt.common_name} ({opt.botanical_name})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#5C634F] font-semibold mb-1.5 font-sans">
                Cultivation Intention Notes
              </label>
              <textarea
                id="seed-notes-input"
                rows={3}
                placeholder="Write custom notes on sun exposure or water schedules, e.g. 'Keep near the kitchen window for mild morning light.'"
                value={newPlantNotes}
                onChange={(e) => setNewPlantNotes(e.target.value)}
                className="w-full bg-[#F4F4ED] text-[#2D3321] border-none rounded-2xl p-3.5 text-xs outline-none focus:ring-1 focus:ring-[#7D9D64] focus:bg-white transition-all resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4 border-t border-dashed border-[#E8E8E1] mt-6 justify-end">
              <button
                id="cancel-planting-btn"
                type="button"
                onClick={() => setIsPlantingNew(false)}
                className="cursor-pointer border border-[#E8E8E1] text-[#5C634F] rounded-full py-2.5 px-5 text-xs font-semibold hover:bg-[#F4F4ED] uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                id="submit-plant-seed-btn"
                type="submit"
                className="cursor-pointer bg-[#2D3321] hover:opacity-90 text-white rounded-full py-2.5 px-6 text-xs font-semibold flex items-center gap-1.5 shadow-sm uppercase tracking-wider"
              >
                <Sprout className="w-4 h-4" />
                Sow Seed
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* CORE SPLIT INTERACTIVE GARDEN PANEL */}
      {session.myGarden.length === 0 ? (
        // Empty state
        <div className="bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-12 text-center max-w-md mx-auto">
          <div className="text-4xl mb-4 text-[#A1A194]">🪴</div>
          <h4 className="text-base font-serif text-[#2D3321] mb-1">
            Your Garden is Empty
          </h4>
          <p className="text-xs text-[#5C634F] mb-6">
            You currently have no active medicinal plant plots sown. Hit the "Plant New Seed" button to start your journey.
          </p>
          <button
            id="empty-garden-plant-btn"
            onClick={() => setIsPlantingNew(true)}
            className="cursor-pointer bg-[#2D3321] text-white rounded-full py-3 px-6 text-xs font-semibold hover:opacity-90 uppercase tracking-widest"
          >
            Sow Your First Seed
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* PLOT SELECTOR STRIP (Left 4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="block text-[10px] font-sans uppercase tracking-widest text-[#5C634F] font-semibold mb-2">
              My Active Plant Plots
            </span>

            {session.myGarden.map((plot) => {
              const active = selectedPlantTab?.id === plot.id;
              
              return (
                <div
                  key={plot.id}
                  id={`garden-plot-card-${plot.id}`}
                  onClick={() => setSelectedPlantTab(plot)}
                  className={`border rounded-3xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between relative ${
                    active 
                      ? 'border-[#2D3321] bg-white shadow-sm' 
                      : 'border-[#E8E8E1] bg-[#FDFDFB] hover:border-[#2D3321]/45'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-2.5 items-center">
                      <div className="text-2xl">
                        {plot.growthStage === 'Seed' && '🟤'}
                        {plot.growthStage === 'Sprout' && '🌱'}
                        {plot.growthStage === 'Seedling' && '🌿'}
                        {plot.growthStage === 'Vegetative' && '☘️'}
                        {plot.growthStage === 'Flowering' && '🌸'}
                        {plot.growthStage === 'Mature' && '🌳'}
                      </div>
                      <div>
                        <h4 className="font-serif text-sm text-[#2D3321]">
                          {plot.plantCommonName}
                        </h4>
                        <span className="text-[10px] text-[#A1A194] block mt-0.5">
                          Sown: {new Date(plot.plantedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <span className="text-[9px] uppercase tracking-wider font-semibold py-1 px-2.5 bg-[#F4F4ED] text-[#2D3321] border border-[#E8E8E1] rounded-full">
                      {plot.growthStage}
                    </span>
                  </div>

                  {/* Progressive Growth Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] text-[#5C634F] font-sans mb-1 uppercase tracking-wider">
                      <span>Nurtured progress:</span>
                      <span className="font-bold text-[#7D9D64]">{plot.growthProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E8E8E1] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#7D9D64] rounded-full transition-all duration-500"
                        style={{ width: `${plot.growthProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Water reminder tag */}
                  <div className="flex items-center justify-between text-[10px] mt-4 pt-3.5 border-t border-[#E8E8E1] border-dashed text-[#5C634F] font-sans uppercase tracking-wider">
                    <span>Watered Today</span>
                    <button
                      id={`plot-quick-water-btn-${plot.id}`}
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid triggering card tabs click
                        handleWaterPlantOnPlot(plot.id);
                      }}
                      className="cursor-pointer text-[#7D9D64] hover:text-[#2D3321] font-semibold flex items-center gap-0.5"
                    >
                      <Droplet className="w-3 h-3 text-sky-500 animate-pulse" />
                      QUICK WATER
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PLOT INTERACTIVE CANVAS (Right 8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {selectedPlantTab && activePlantDetails ? (
              <div className="bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-6 shadow-sm">
                
                {/* Visual Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8E1] pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-serif text-[#2D3321]">
                      Nurturing Plot: {selectedPlantTab.plantCommonName}
                    </h3>
                    <p className="text-xs text-[#5C634F] italic font-sans mt-0.5">
                      {activePlantDetails.botanical_name} ({activePlantDetails.family})
                    </p>
                  </div>

                  {/* Plot Harvest/Uproot option */}
                  <button
                    id="uproot-plot-btn"
                    onClick={() => handleUprootPlot(selectedPlantTab.id)}
                    className="cursor-pointer text-[10px] font-sans text-red-600 hover:text-red-700 bg-red-50/50 hover:bg-red-50 py-1.5 px-3.5 rounded-full border border-red-100 flex items-center gap-1 uppercase tracking-wider font-semibold"
                    title="Uproot and harvest this pot segments"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Uproot Container
                  </button>
                </div>

                {/* Split canvas and details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  
                  {/* Three canvas rendering of current plot state/stage */}
                  <div className="relative h-[340px] border border-[#E8E8E1] rounded-2xl overflow-hidden">
                    <ThreePlantCanvas
                      plant={activePlantDetails}
                      growthStage={selectedPlantTab.growthStage}
                    />
                  </div>

                  {/* Cultivator commentary logs and controls */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest bg-[#F4F4ED] text-[#2D3321] py-1.5 px-3.5 border border-[#E8E8E1] rounded-full mb-3.5 inline-block font-semibold font-sans">
                        🛠️ Care & Watering Station
                      </span>

                      <div className="space-y-4">
                        <div className="bg-[#F4F4ED] rounded-2xl p-4 border border-[#E8E8E1]">
                          <h5 className="text-xs font-semibold text-[#2D3321] font-sans uppercase tracking-wider">Cultivation Care Guidelines</h5>
                          <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed font-sans">
                            {activePlantDetails.cultivation}
                          </p>
                        </div>

                        {/* Interactive Biological Water Explanation Panel */}
                        <div className="bg-sky-50/60 border border-sky-100 rounded-2xl p-4 relative overflow-hidden transition-all duration-300">
                          {showWaterFeedback && (
                            <div className="absolute inset-0 bg-sky-200/20 animate-pulse pointer-events-none" />
                          )}
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="text-[10px] uppercase tracking-wider text-sky-800 font-bold flex items-center gap-1.5 font-sans">
                              <Droplet className="w-3.5 h-3.5 text-sky-500 animate-bounce" />
                              Active Hydration Impact
                            </h5>
                            {showWaterFeedback && (
                              <span className="text-[8px] font-mono uppercase bg-sky-100 text-sky-700 py-0.5 px-1.5 rounded animate-pulse font-bold">
                                Fluid Absorbed!
                              </span>
                            )}
                          </div>
                          
                          <div className="space-y-2.5 text-left">
                            <div>
                              <span className="text-[8px] uppercase tracking-widest text-[#5C634F] block font-bold leading-none font-sans">
                                What Watering is Doing Now:
                              </span>
                              <p className="text-xs text-[#2D3321] mt-1 leading-relaxed font-sans font-medium">
                                {STAGE_EXPLANATIONS[selectedPlantTab.growthStage]?.doing}
                              </p>
                            </div>
                            <div className="border-t border-sky-100/60 pt-2.5">
                              <span className="text-[8px] uppercase tracking-widest text-[#5C634F] block font-bold leading-none font-sans">
                                Next Stage ({STAGE_EXPLANATIONS[selectedPlantTab.growthStage]?.nextStageName}):
                              </span>
                              <p className="text-[11px] text-[#5C634F] mt-1 leading-relaxed italic font-sans font-medium">
                                {STAGE_EXPLANATIONS[selectedPlantTab.growthStage]?.nextStage}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h5 className="text-[10px] uppercase tracking-widest text-[#5C634F] font-semibold font-sans mb-1.5">Your Sandbox Notes</h5>
                          <p className="text-xs text-[#5C634F] bg-white p-3.5 rounded-2xl border border-[#E8E8E1] leading-relaxed italic font-sans">
                            "{selectedPlantTab.notes || 'No custom notes provided yet. Water periodically to induce cellular growth.'}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Care control triggers */}
                    <div className="border-t border-[#E8E8E1] pt-5 mt-6">
                      <div className="flex items-center gap-4 justify-between">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-[#A1A194] block font-sans">Growth Stage:</span>
                          <span className="text-sm font-serif text-[#2D3321] uppercase">
                            {selectedPlantTab.growthStage} ({selectedPlantTab.growthProgress}%)
                          </span>
                        </div>

                        <button
                          id="water-plot-action"
                          onClick={() => handleWaterPlantOnPlot(selectedPlantTab.id)}
                          disabled={selectedPlantTab.growthProgress >= 100}
                          className="cursor-pointer bg-[#2D3321] hover:opacity-95 disabled:bg-[#F4F4ED] disabled:text-[#A1A194] border disabled:border-[#E8E8E1] text-white rounded-full py-2.5 px-5 text-xs font-semibold flex items-center gap-1.5 shadow-sm uppercase tracking-wider font-sans"
                        >
                          <Droplet className="w-3.5 h-3.5 animate-pulse" />
                          {selectedPlantTab.growthProgress >= 100 ? 'Fully Mature!' : 'Feed Water'}
                        </button>
                      </div>
                    </div>

                  </div>

                </div>

                {/* TEXT-BASED BIOLOGICAL ROADMAP PROGRESS */}
                <div className="mt-8 border-t border-[#E8E8E1] pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-lg">📜</span>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-[#2D3321] font-sans">
                        Biological Growth Progress Roadmap
                      </h4>
                      <p className="text-[10px] text-[#5C634F] font-sans">
                        Full developmental chronology and cellular milestones of your <span className="font-semibold text-[#7D9D64]">{selectedPlantTab.plantCommonName}</span> specimen explained in literal text.
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3">
                    {(['Seed', 'Sprout', 'Seedling', 'Vegetative', 'Flowering', 'Mature'] as GrowthStageType[]).map((stageItem) => {
                      const isActive = selectedPlantTab.growthStage === stageItem;
                      const isCompleted = getStageIndex(selectedPlantTab.growthStage) > getStageIndex(stageItem);
                      const isUpcoming = getStageIndex(selectedPlantTab.growthStage) < getStageIndex(stageItem);

                      return (
                        <div 
                          key={stageItem} 
                          className={`rounded-2xl p-3 border transition-all duration-300 relative overflow-hidden ${
                            isActive 
                              ? 'bg-[#7D9D64]/10 border-[#7D9D64] ring-1 ring-[#7D9D64]/20 shadow-sm' 
                              : isCompleted 
                                ? 'bg-[#F4F4ED]/50 border-[#E8E8E1] opacity-[0.85]' 
                                : 'bg-[#FAFAF7]/40 border-[#F0F0EB] opacity-[0.55]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-2">
                            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                              isActive ? 'text-[#2D3321]' : 'text-[#5C634F]'
                            }`}>
                              {stageItem}
                            </span>
                            <span className="text-xs">
                              {isActive && '⭐'}
                              {isCompleted && '✅'}
                              {isUpcoming && '🔒'}
                            </span>
                          </div>
                          
                          <p className="text-[10px] text-[#5C634F] leading-snug font-sans">
                            {stageItem === 'Seed' && (
                              <span><strong>0% - 10%</strong>: Seed imbibes water, triggering enzymatic reactions to break embryonic dormancy.</span>
                            )}
                            {stageItem === 'Sprout' && (
                              <span><strong>10% - 25%</strong>: Radical anchors, and the seed-stalk pushes cotyledons up into sunlight.</span>
                            )}
                            {stageItem === 'Seedling' && (
                              <span><strong>25% - 50%</strong>: Rapid taproot expansion under the soil, unfurling first true active leaves.</span>
                            )}
                            {stageItem === 'Vegetative' && (
                              <span><strong>50% - 80%</strong>: Rich biomass enlargement. Massive solar absorption to synthesize early herbal properties.</span>
                            )}
                            {stageItem === 'Flowering' && (
                              <span><strong>80% - 100%</strong>: Blossoms generate essential resins, oils, and secondary clinical compounds.</span>
                            )}
                            {stageItem === 'Mature' && (
                              <span><strong>100%</strong>: Botanical canopy fully mature. Peak therapeutic chemical potency unlocked.</span>
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* GAMIFIED BADGE/CERTIFICATE PRINT PANEL ON WORK COMPLETION */}
                {selectedPlantTab.growthStage === 'Mature' && (
                  <div className="mt-8 bg-[#F4F4ED] border border-[#E8E8E1] rounded-3xl p-6 relative overflow-hidden animate-fade-in text-[#2D3321]">
                    <div className="absolute right-6 top-6 text-8xl opacity-5 font-bold leading-none select-none pointer-events-none">
                      🎓
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-white rounded-2xl border border-[#E8E8E1] text-[#2D3321] flex items-center justify-center text-xl shrink-0 shadow-sm">
                        <Award className="w-6 h-6 animate-spin" style={{ animationDuration: '10s' }} />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#5C634F] font-semibold block">Certified Botanical Excellence</span>
                        <h4 className="text-lg font-serif text-[#2D3321] mt-1">
                          Herbal Cultivator Certificate Unlocked!
                        </h4>
                        <p className="text-xs text-[#5C634F] leading-relaxed mt-1.5 italic">
                          Congratulations! You have successfully watered, monitored, and nurtured your <strong>{selectedPlantTab.plantCommonName}</strong> specimen from a single dormant organic seed up to a robust, therapeutics-active <strong>Mature {selectedPlantTab.plantCommonName} Shrub</strong>. You have demonstrated rigorous care parameters inline with professional gardening science.
                        </p>
                        
                        <div className="flex gap-4 mt-4 text-[9px] font-mono text-[#5C634F] border-t border-[#E8E8E1] pt-3">
                          <span>Recipient: {session.username}</span>
                          <span>License: MB-{selectedPlantTab.id.slice(5, 12).toUpperCase()}</span>
                          <span>Status: ACTIVE MASTER CULTIVATOR</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="w-full h-[400px] border border-dashed border-[#E8E8E1] rounded-3xl flex items-center justify-center text-center p-6 bg-[#FDFDFB]">
                <div>
                  <span className="text-4xl text-[#A1A194]">🌵</span>
                  <h4 className="font-serif text-[#2D3321] text-base mt-2">No Active Plot Selected</h4>
                  <p className="text-xs text-[#5C634F] mt-1">Please select an available plant plot on the left panel to begin monitor guidelines.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
