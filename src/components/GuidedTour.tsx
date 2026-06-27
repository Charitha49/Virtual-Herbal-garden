import { useState, useEffect, useRef } from 'react';
import { VIRTUAL_TOURS, MEDICINAL_PLANTS, PlantExtended } from '../data/plants';
import { TourStop, VirtualTour } from '../types';
import ThreePlantCanvas from './ThreePlantCanvas';
import { Play, Pause, ArrowRight, ArrowLeft, Award, Sparkles, BookOpen, Volume2, Mic } from 'lucide-react';

export default function GuidedTour() {
  const [selectedTour, setSelectedTour] = useState<VirtualTour | null>(null);
  const [currentStopIndex, setCurrentStopIndex] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [animatedText, setAnimatedText] = useState<string>('');
  const [typedIndex, setTypedIndex] = useState<number>(0);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Restart parameters when entering new tour stops
  const startTour = (tour: VirtualTour) => {
    setSelectedTour(tour);
    setCurrentStopIndex(0);
    setIsPlayingAudio(true);
  };

  const endTour = () => {
    setSelectedTour(null);
    setIsPlayingAudio(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const currentStop: TourStop | undefined = selectedTour?.stops[currentStopIndex];
  
  // Find matching plant extended details
  const currentPlant: PlantExtended | undefined = MEDICINAL_PLANTS.find(
    (p) => p.common_name.toLowerCase() === currentStop?.plantCommonName.toLowerCase()
  );

  // Handle actual Speech Synthesis (real-time vocal voiceover narration)
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    if (!selectedTour || !currentStop) {
      window.speechSynthesis.cancel();
      return;
    }

    const synth = window.speechSynthesis;

    if (isPlayingAudio) {
      if (synth.speaking && synth.paused) {
        synth.resume();
      } else if (!synth.speaking) {
        // Cancel any pending speech from previous actions to prevent stacking
        synth.cancel();

        const utterance = new SpeechSynthesisUtterance(currentStop.audioNarration);
        utteranceRef.current = utterance; // Keep active reference to avoid browser garbage collection cutting off speech
        
        // Sync speed with speed controls (1x, 1.5x, 2x)
        utterance.rate = audioSpeed;
        utterance.pitch = 1.05; // Friendly, professional, clear pitch

        // Attempt to select a suitable natural female voice simulating Dr. Rosemary's persona
        const voices = synth.getVoices();
        const preferredVoice = voices.find((v) => {
          const nameLower = v.name.toLowerCase();
          return (
            (nameLower.includes('google') || 
             nameLower.includes('natural') || 
             nameLower.includes('zira') || 
             nameLower.includes('samantha') || 
             nameLower.includes('hazel') ||
             nameLower.includes('female')) &&
            v.lang.startsWith('en')
          );
        }) || voices.find((v) => v.lang.startsWith('en'));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onend = () => {
          setIsPlayingAudio(false); // Natural speech end flips state
          utteranceRef.current = null;
        };

        utterance.onerror = (err) => {
          console.warn("Speech synthesis notice:", err);
          setIsPlayingAudio(false);
          utteranceRef.current = null;
        };

        synth.speak(utterance);
      }
    } else {
      if (synth.speaking && !synth.paused) {
        synth.pause();
      }
    }

    return () => {
      // Do not clean cancel on simple speed updates, let controls execute cancel when required
    };
  }, [currentStopIndex, selectedTour, isPlayingAudio, audioSpeed, currentStop]);

  // Handle complete cancel on stop transition to restart with clean audio stream
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAnimatedText('');
    setTypedIndex(0);
  }, [currentStopIndex, selectedTour]);

  // Progressive typewriter effect representing voice narration
  useEffect(() => {
    if (!currentStop || !isPlayingAudio) return;
    
    if (typedIndex < currentStop.audioNarration.length) {
      const timeout = setTimeout(() => {
        setAnimatedText((prev) => prev + currentStop.audioNarration[typedIndex]);
        setTypedIndex((prev) => prev + 1);
      }, 25 / audioSpeed); // Speed scale modifier
      return () => clearTimeout(timeout);
    }
    // We removed the auto-disable state here so that visual typing finishing early does not cut off voice synthesis!
  }, [isPlayingAudio, typedIndex, currentStop, audioSpeed]);

  const handleNext = () => {
    if (!selectedTour) return;
    if (currentStopIndex < selectedTour.stops.length - 1) {
      setCurrentStopIndex((prev) => prev + 1);
      setIsPlayingAudio(true);
    } else {
      // Finished the tour!
      setIsPlayingAudio(false);
    }
  };

  const handlePrev = () => {
    if (currentStopIndex > 0) {
      setCurrentStopIndex((prev) => prev - 1);
      setIsPlayingAudio(true);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6" id="guided-tour-view">
      
      {!selectedTour ? (
        // 1. Tour Catalog Screen
        <div>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif tracking-tight text-[#2D3321] mb-3 animate-fade-in">
              Guided Virtual Garden Tours
            </h2>
            <p className="max-w-xl mx-auto text-[#5C634F] text-sm leading-relaxed">
              Let our chief herbal botanist, Dr. Rosemary Forest, guide you through specialized collections of botanical wisdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIRTUAL_TOURS.map((tour) => {
              return (
                <div
                  key={tour.id}
                  id={`tour-card-${tour.id}`}
                  className="border border-[#E8E8E1] bg-[#FDFDFB] hover:border-[#2D3321]/45 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:scale-[1.01]"
                  onClick={() => startTour(tour)}
                >
                  <div>
                    <span className="inline-block text-[9px] font-sans tracking-widest uppercase py-1.5 px-3 rounded-full bg-[#F4F4ED] border border-[#E8E8E1] mb-4 font-semibold text-[#2D3321]">
                      🌿 {tour.category} Theme
                    </span>
                    <h3 className="text-xl font-serif text-[#2D3321] mb-2">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-[#5C634F] leading-relaxed mb-6">
                      {tour.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold mt-auto pt-4 border-t border-dashed border-[#E8E8E1]">
                    <span className="text-[#A1A194] font-sans text-[10px] uppercase tracking-wider">
                      {tour.stops.length} Guided Stops
                    </span>
                    <button
                      id={`start-tour-btn-${tour.id}`}
                      className="cursor-pointer bg-[#2D3321] hover:opacity-90 text-white py-2 px-4 rounded-full text-xs font-medium uppercase tracking-wider flex items-center gap-1 shadow-sm transition-all"
                    >
                      Enter Tour
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expert Greeting Card */}
          <div className="mt-12 bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-6 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-16 h-16 rounded-full bg-[#F4F4ED] flex items-center justify-center text-2xl border border-[#E8E8E1] shrink-0">
              👩‍🔬
            </div>
            <div>
              <h4 className="font-serif text-[#2D3321] text-lg">Meet Your Resident Botanist</h4>
              <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed italic pr-4">
                "Hello, candidate! I am Dr. Rosemary Forest. I have curated these tours to unpack centuries of global herbal traditions under modern scientific microscopes. Simply select a portal theme above, and I will narrate the magical biochemical processes occurring inside these leaves as we stroll together."
              </p>
            </div>
          </div>
        </div>
      ) : (
        // 2. Active Tour Screen (Split-Screen Interactive Stage)
        <div className="animate-fade-in">
          
          {/* Header navigation bar */}
          <div className="flex items-center justify-between border-b border-[#E8E8E1] pb-4 mb-6">
            <div>
              <button
                id="back-to-catalog-btn"
                onClick={endTour}
                className="cursor-pointer text-[10px] font-sans text-[#5C634F] hover:text-[#2D3321] tracking-widest uppercase flex items-center gap-1 font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Exit Guided Tour
              </button>
              <h3 className="text-xl font-serif text-[#2D3321] mt-1">
                {selectedTour.title}
              </h3>
            </div>
            
            {/* Steps indicator nodes */}
            <div className="flex items-center gap-2 bg-[#F4F4ED] border border-[#E8E8E1] rounded-full py-1.5 px-4.5">
              {selectedTour.stops.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStopIndex
                      ? 'w-6 bg-[#2D3321]'
                      : index < currentStopIndex
                      ? 'w-2 bg-[#7D9D64]'
                      : 'w-2 bg-[#E8E8E1]'
                  }`}
                />
              ))}
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#5C634F] ml-2">
                Stop {currentStopIndex + 1}/{selectedTour.stops.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* STOP INTERACTIVE 3D EXPLORER (Left 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative h-[300px] lg:h-[400px]">
                {currentPlant ? (
                  <ThreePlantCanvas
                    plant={currentPlant}
                    growthStage="Flowering" // Guided tour displays full flowering mature specimen
                  />
                ) : (
                  <div className="w-full h-full bg-[#F4F4ED] rounded-2xl flex items-center justify-center text-[#5C634F] text-xs">
                    Generating 3D asset scene...
                  </div>
                )}
                
                {/* Floating botanical taxonomy overlay */}
                <div className="absolute top-4 right-4 bg-[#FDFDFB]/95 backdrop-blur-md border border-[#E8E8E1] rounded-2xl p-4 shadow-sm text-[#2D3312] flex flex-col max-w-xs transition-all pointer-events-none">
                  <span className="text-[9px] font-sans tracking-widest uppercase text-[#5C634F] font-semibold mb-1">Focus Specimen</span>
                  <span className="font-serif text-sm text-[#2D3321]">{currentPlant?.common_name}</span>
                  <span className="text-xs font-sans text-[#A1A194] italic mt-0.5">{currentPlant?.botanical_name}</span>
                  <span className="text-[10px] bg-[#F4F4ED] text-[#2D3321] font-semibold py-1 px-2.5 rounded-full mt-2.5 w-max border border-[#E8E8E1] uppercase tracking-wider">
                    {currentPlant?.family} Family
                  </span>
                </div>
              </div>
            </div>

            {/* STOP DETAILED COMMENTARY (Right 7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-6 shadow-sm">
              <div>
                
                {/* Stop Title and subtitle */}
                <span className="inline-block text-[10px] font-sans tracking-widest uppercase py-1.5 px-3.5 bg-[#F4F4ED] text-[#2D3321] border border-[#E8E8E1] rounded-full mb-3">
                  STATION STOP {currentStopIndex + 1}: {currentStop?.plantCommonName}
                </span>
                
                <h3 className="text-2xl font-serif text-[#2D3321] tracking-tight">
                  {currentStop?.title}
                </h3>

                {/* Dr. Rosemary Narrator voice portal card */}
                <div className="mt-5 bg-[#F4F4ED] border border-[#E8E8E1] rounded-3xl p-6 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 text-7xl opacity-5 pointer-events-none select-none">
                    👩‍🔬
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg border border-[#E8E8E1]">
                      👩‍🔬
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#5C634F] block">Resident Botanist Narrates:</span>
                      <span className="text-sm font-serif text-[#2D3321] block">Dr. Rosemary Forest</span>
                    </div>

                    {/* Animated Soundwave lines when voice is typing */}
                    {isPlayingAudio && (
                      <div className="flex items-end gap-0.5 ml-auto h-5">
                        <div className="w-1 bg-[#7D9D64] rounded-full animate-bounce" style={{ height: '70%', animationDuration: '0.6s' }} />
                        <div className="w-1 bg-[#7D9D64] rounded-full animate-bounce" style={{ height: '100%', animationDuration: '0.8s' }} />
                        <div className="w-1 bg-[#7D9D64] rounded-full animate-bounce" style={{ height: '40%', animationDuration: '0.5s' }} />
                        <div className="w-1 bg-[#7D9D64] rounded-full animate-bounce" style={{ height: '80%', animationDuration: '0.7s' }} />
                      </div>
                    )}
                  </div>

                  {/* Progressive Voice narration text block */}
                  <div className="bg-white rounded-2xl p-4 min-h-[140px] border border-[#E8E8E1] text-[#5C634F] text-xs md:text-sm leading-relaxed font-sans italic">
                    {animatedText || <span className="text-[#A1A194] italic">Press play to start voiceover narration...</span>}
                    {isPlayingAudio && typedIndex < (currentStop?.audioNarration?.length || 0) && (
                      <span className="inline-block w-1.5 h-4 bg-[#7D9D64] ml-1 animate-pulse" />
                    )}
                  </div>

                  {/* Playback parameters controls */}
                  <div className="flex flex-wrap items-center mt-4 gap-4 justify-between border-t border-[#E8E8E1] pt-4.5 text-xs">
                    <div className="flex items-center gap-3">
                      <button
                        id="play-pause-audio"
                        onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                        className="cursor-pointer bg-[#2D3321] hover:opacity-95 text-white rounded-full py-2 px-4.5 flex items-center gap-1.5 font-semibold transition-colors uppercase tracking-wider text-[10px]"
                      >
                        {isPlayingAudio ? (
                          <>
                            <Pause className="w-3.5 h-3.5" /> Pause Voice
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 ml-0.5" /> Resume Voice
                          </>
                        )}
                      </button>

                      <button
                        id="restart-narration-btn"
                        onClick={() => {
                          setTypedIndex(0);
                          setAnimatedText('');
                          setIsPlayingAudio(true);
                        }}
                        className="cursor-pointer text-[#5C634F] hover:text-[#2D3321] transition-opacity text-[10px] uppercase font-bold tracking-wider underline decoration-dotted decoration-[#7D9D64] underline-offset-4"
                      >
                        Reset
                      </button>
                    </div>

                    {/* Speech Speed Selecter */}
                    <div className="flex items-center gap-2">
                      <span className="text-[#5C634F] text-[10px] uppercase font-medium tracking-wider">Speed:</span>
                      <div className="flex bg-white border border-[#E8E8E1] rounded-full p-0.5">
                        {[1, 1.5, 2].map((spd) => (
                          <button
                            key={spd}
                            id={`speed-btn-${spd}`}
                            onClick={() => setAudioSpeed(spd)}
                            className={`cursor-pointer text-[10px] font-mono py-1 px-2.5 rounded-full transition-all ${
                              audioSpeed === spd
                                ? 'bg-[#2D3321] text-white font-semibold'
                                : 'text-[#5C634F] hover:text-[#2D3321]'
                            }`}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Scientific validation facts card */}
                <div className="mt-5 border border-[#E8E8E1] bg-[#F8F9F4] rounded-2xl p-4 flex gap-3.5 items-start animate-fade-in text-left">
                  <div className="p-2 rounded-xl bg-white border border-[#E8E8E1] text-[#2D3321] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-sans text-[#2D3321] uppercase tracking-wider font-semibold">Science & Clinic Spotlight</h5>
                    <p className="text-xs text-[#5C634F] leading-relaxed mt-1">
                      {currentStop?.educationalInfo}
                    </p>
                  </div>
                </div>

                {/* Plant Growth Stages Explained in Words */}
                {currentPlant && currentPlant.growth_stages_info && (
                  <div className="mt-5 border border-[#E8E8E1] bg-[#FDFDFB] rounded-2xl p-5 animate-fade-in text-left">
                    <div className="flex items-center gap-2 mb-3.5 pb-2 border-b border-[#E8E8E1]">
                      <span className="text-lg">🌱</span>
                      <h5 className="text-[11px] font-sans text-[#2D3321] uppercase tracking-wider font-semibold">Life-Cycle Stages & Chronology</h5>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {currentPlant.growth_stages_info.map((stage, idx) => (
                        <div key={idx} className="bg-[#FAFAF7] border border-[#E8E8E1] rounded-xl p-3.5 hover:border-[#7D9D64]/30 transition-all">
                          <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                            <span className="text-[10px] font-bold text-[#2D3321] uppercase tracking-wider">
                              {idx + 1}. {stage.stage}
                            </span>
                            <span className="text-[9px] font-sans font-semibold text-[#7D9D64] bg-[#F4F4ED] py-0.5 px-2 rounded-full border border-[#E8E8E1] leading-none">
                              🕒 {stage.duration}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#5C634F] leading-relaxed">
                            {stage.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Step Navigation Actions */}
              <div className="mt-8 border-t border-dashed border-[#E8E8E1] pt-5 flex items-center justify-between">
                <button
                  id="tour-prev-btn"
                  onClick={handlePrev}
                  disabled={currentStopIndex === 0}
                  className="cursor-pointer hover:bg-[#F4F4ED] border disabled:opacity-35 disabled:hover:bg-transparent text-[#2D3321] border-[#E8E8E1] rounded-full py-2 px-5 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous Stop
                </button>

                {currentStopIndex < selectedTour.stops.length - 1 ? (
                  <button
                    id="tour-next-btn"
                    onClick={handleNext}
                    className="cursor-pointer bg-[#2D3321] hover:opacity-90 text-white rounded-full py-2 px-5 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
                  >
                    Next Stop
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="finish-tour-btn"
                    onClick={endTour}
                    className="cursor-pointer bg-[#7D9D64] hover:bg-[#5c8a4c] text-white rounded-full py-2 px-6 text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm transition-all animate-pulse"
                  >
                    🎉 Complete Guided Tour
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
