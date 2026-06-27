import { useState, useEffect, useRef } from 'react';
import { UserSession, Plant } from './types';
import { MEDICINAL_PLANTS, PlantExtended } from './data/plants';
import ThreePlantCanvas from './components/ThreePlantCanvas';
import GuidedTour from './components/GuidedTour';
import AuthScreen from './components/AuthScreen';
import MyGarden from './components/MyGarden';
import { 
  Leaf, Search, FileText, Compass, Sprout, MessageSquare, 
  Menu, X, Sparkles, AlertTriangle, BookOpen, Check, Copy, LogOut, CheckCircle, Maximize2,
  Volume2, VolumeX, Play, Pause, Square, Headphones
} from 'lucide-react';

const REAL_PLANT_PHOTOS: Record<string, string> = {
  'Tulsi': '/api/proxy-image?url=' + encodeURIComponent('https://blog.theayurvedaexperience.com/wp-content/uploads/2025/08/Tulsi-leaf-tree-in-garden-ayurveda-holy-plant.webp'),
  'Amla': '/api/proxy-image?url=' + encodeURIComponent('https://media.istockphoto.com/id/504712005/photo/indian-gooseberry-phyllanthus-emblica.jpg?s=612x612&w=0&k=20&c=p308VSKEBdiyA6X8B4W3UYj60m6LS4bUBQbKc8E9DuI='),
  'Chamomile': '/api/proxy-image?url=' + encodeURIComponent('https://www.kew.org/sites/default/files/styles/original/public/2020-07/Anthemis_nobilis_prg_1.jpg.webp?itok=RkMR5PWd'),
  'Aloe Vera': '/api/proxy-image?url=' + encodeURIComponent('https://planetdesert.com/cdn/shop/articles/587654299891_efa7e980-ae6a-4816-8516-fe3db0aa7978.jpg?v=1778698645'),
  'Turmeric': '/api/proxy-image?url=' + encodeURIComponent('https://m.media-amazon.com/images/I/91WedoG7YKL.jpg'),
  'Ginger': '/api/proxy-image?url=' + encodeURIComponent('https://t3.ftcdn.net/jpg/19/49/44/62/360_F_1949446275_jnxLUh1bFbhggDcXwyQFQeZmmt9jsAx3.jpg'),
  'Lavender': '/api/proxy-image?url=' + encodeURIComponent('https://media.gettyimages.com/id/1154953887/photo/lavender-field-at-sunset-valensole-provence-france.jpg?s=612x612&w=0&k=20&c=QzAsx_1AvM9U7YpOs2DPpBhdBbN9nFQtp4mVkbQOSiw='),
  'Neem': '/api/proxy-image?url=' + encodeURIComponent('https://t4.ftcdn.net/jpg/02/80/74/89/360_F_280748986_NIcMqgW7sbUWluJf0IZwYMaegffoZwzm.jpg'),
  'Peppermint': '/api/proxy-image?url=' + encodeURIComponent('https://www.gardenia.net/wp-content/uploads/2023/05/learn-how-to-grow-and-care-mint-300x300.webp'),
  'Ashwagandha': '/api/proxy-image?url=' + encodeURIComponent('https://m.media-amazon.com/images/I/51Ym73M2wWL.jpg'),
  'Rosemary': '/api/proxy-image?url=' + encodeURIComponent('https://static.vecteezy.com/system/resources/thumbnails/067/530/572/small/rosemary-sprig-with-tiny-purple-blossoms-photo.jpg'),
  'Ginkgo Biloba': '/api/proxy-image?url=' + encodeURIComponent('https://static.vecteezy.com/system/resources/thumbnails/039/669/464/small/ai-generated-maidenhair-or-ginkgo-biloba-leaves-healing-plant-in-traditional-chinese-medicine-photo.jpeg'),
  'Echinacea': '/api/proxy-image?url=' + encodeURIComponent('https://img.lb.wbmdstatic.com/vim/live/webmd/consumer_assets/site_images/article_thumbnails/BigBead/health_benefits_of_echinacea_bigbead/1800x1200_health_benefits_of_echinacea_bigbead.jpg?resize=750px:*&output-quality=75'),
  'Ginseng': '/api/proxy-image?url=' + encodeURIComponent('https://static.vecteezy.com/system/resources/thumbnails/075/297/224/small/a-sunlit-portrait-of-a-single-panax-ginseng-in-pure-sunlight-photo.jpg'),
  'Moringa': '/api/proxy-image?url=' + encodeURIComponent('https://img.lb.wbmdstatic.com/vim/live/webmd/consumer_assets/site_images/articles/health_tools/the_truth_about_moringa_slideshow/1800ss_sciencesource_rm_moringa_tree.jpg?resize=728px:*&output-quality=75'),
  'Garlic': '/api/proxy-image?url=' + encodeURIComponent('https://t3.ftcdn.net/jpg/02/05/28/42/360_F_205284266_blgQCK3vaRcKmx8C583qu73lKLZ8i4j9.jpg'),
  'Gotu Kola': '/api/proxy-image?url=' + encodeURIComponent('https://thumbs.dreamstime.com/b/closeup-leaves-gotu-kola-asiatic-pennywort-indian-sun-light-herb-medical-concept-selective-focus-130739307.jpg'),
  'Calendula': '/api/proxy-image?url=' + encodeURIComponent('https://media.gettyimages.com/id/1402498616/photo/pot-marigold.jpg?s=612x612&w=0&k=20&c=B95yyvvkUL0V7PkbxfX9czmnsk3tg5dTfQo_n5IGOMk='),
  'Valerian': '/api/proxy-image?url=' + encodeURIComponent('https://media.istockphoto.com/id/1295954501/photo/summer-background-with-flowers-and-plants.jpg?s=612x612&w=0&k=20&c=t1p025oZYBx5-BuO0Ps7Dpn8gi1EwjwTV_L6kVOX52w='),
  "St. John's Wort": '/api/proxy-image?url=' + encodeURIComponent('https://mdc.mo.gov/sites/default/files/styles/species_banner/public/mo_nature/media/images/2014/05/common_st_johns-wort_fruits_flower_5-22-14.jpg?h=ed80be45&itok=0jdKL8MM'),
  'Elderberry': '/api/proxy-image?url=' + encodeURIComponent('https://static.vecteezy.com/system/resources/thumbnails/075/138/040/small/elderberry-in-gentle-light-rain-photo.jpg'),
  'Milk Thistle': '/api/proxy-image?url=' + encodeURIComponent('https://plantura.garden/uk/wp-content/uploads/sites/2/2022/04/milk-thistle-flower-1024x683.jpeg?x54327'),
  'Lemon Balm': '/api/proxy-image?url=' + encodeURIComponent('https://plantura.garden/uk/wp-content/uploads/sites/2/2021/09/classic-lemon-balm-variety-1024x683.jpg?x54327'),
  'Yarrow': '/api/proxy-image?url=' + encodeURIComponent('https://cdn.shopify.com/s/files/1/0061/1391/9089/files/Close-up_of_Wild_Yarrow_Flowers_in_Bloom.jpg?v=1754579472'),
  'Hibiscus': '/api/proxy-image?url=' + encodeURIComponent('https://media.istockphoto.com/id/1050715338/photo/tree-with-big-red-flowers-hibiscus.jpg?s=612x612&w=0&k=20&c=l9BcTVnIUlS7voi5_YSrV9tGJbYDdu4dX3NnHMaQrO4='),
  'Dandelion': '/api/proxy-image?url=' + encodeURIComponent('https://plus.unsplash.com/premium_photo-1663127675069-2a52f0eb9c75?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZGFuZGVsaW9ufGVufDB8fDB8fHww'),
  'Licorice': '/api/proxy-image?url=' + encodeURIComponent('https://t3.ftcdn.net/jpg/00/73/25/98/360_F_73259872_0azXbuIrLXzQMIUYn232QmODGndu082q.jpg'),
  'Sage': '/api/proxy-image?url=' + encodeURIComponent('https://static.vecteezy.com/system/resources/thumbnails/053/189/460/small/fresh-sage-leaves-in-a-garden-with-dew-drops-free-photo.jpg'),
  'Thyme': '/api/proxy-image?url=' + encodeURIComponent('https://static4.depositphotos.com/1015060/446/i/450/depositphotos_4465132-stock-photo-thyme-plants.jpg'),
  'Fenugreek': '/api/proxy-image?url=' + encodeURIComponent('https://media.istockphoto.com/id/1806065502/photo/fenugreek-plants-in-the-garden.jpg?s=612x612&w=0&k=20&c=O4ReKULM8qzhJ2LeZwFEV0axlaBkIS6yBFea-cf0gfo=')
};

const REAL_PLANT_SOURCES: Record<string, string> = {
  'Tulsi': 'https://en.wikipedia.org/wiki/Ocimum_tenuiflorum',
  'Amla': 'https://en.wikipedia.org/wiki/Phyllanthus_emblica',
  'Chamomile': 'https://en.wikipedia.org/wiki/Chamomile',
  'Aloe Vera': 'https://en.wikipedia.org/wiki/Aloe_vera',
  'Turmeric': 'https://en.wikipedia.org/wiki/Turmeric',
  'Ginger': 'https://en.wikipedia.org/wiki/Ginger',
  'Lavender': 'https://en.wikipedia.org/wiki/Lavandula',
  'Neem': 'https://en.wikipedia.org/wiki/Azadirachta_indica',
  'Peppermint': 'https://en.wikipedia.org/wiki/Peppermint',
  'Ashwagandha': 'https://en.wikipedia.org/wiki/Withania_somnifera',
  'Rosemary': 'https://www.housebeautiful.com/uk/garden/plants/a64742130/rosemary-plant-care-guide/',
  'Ginkgo Biloba': 'https://en.wikipedia.org/wiki/Ginkgo_biloba',
  'Echinacea': 'https://www.kingsseeds.co.nz/products/echinacea-purple-coneflower',
  'Ginseng': 'https://www.nexira.com/ingredient-of-the-month-ginseng/',
  'Moringa': 'https://anugrahasseedsworld.in/product/dwarf-drumsticks/',
  'Garlic': 'https://utgardens.tennessee.edu/the-most-wonderful-time-of-the-year-garlic/',
  'Gotu Kola': 'https://www.news-medical.net/health/What-is-Gotu-Kola-A-Guide-to-its-Science-and-Health-Benefits.aspx',
  'Calendula': 'https://hort.extension.wisc.edu/articles/calendula-calendula-officinalis/',
  'Valerian': 'https://www.turbosquid.com/3d-models/3d-valeriana-officinalis-model-1943970',
  "St. John's Wort": 'https://www.naturescape.co.uk/product/common-st-johns-wort/',
  'Elderberry': 'https://www.pei-untamed.com/post/common-elderberry',
  'Milk Thistle': 'https://www.origym.co.uk/blog/milk-thistle/',
  'Lemon Balm': 'https://foragerchef.com/lemon-balm/',
  'Yarrow': 'https://www.prairiemoon.com/achillea-millefolium-yarrow',
  'Hibiscus': 'https://www.gardengatemagazine.com/articles/flowers-plants/plant-guide/how-to-grow-hardy-hibiscus/',
  'Dandelion': 'https://stockcake.com/i/serene-dandelion-field_432938_586625',
  'Licorice': 'https://www.nccih.nih.gov/health/licorice-root',
  'Sage': 'https://bio-norm.com/product/sage-extract/',
  'Thyme': 'https://greenharvest.com.au/products/thyme-common',
  'Fenugreek': 'https://www.everwilde.com/store/Fenugreek-Herb-Seed.html'
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'database' | 'tours' | 'garden' | 'report'>('database');
  const [session, setSession] = useState<UserSession | null>(null);
  
  // Search & Filter state parameters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterFamily, setFilterFamily] = useState<string>('All');
  const [filterClimate, setFilterClimate] = useState<string>('All');
  const [selectedPlantDetails, setSelectedPlantDetails] = useState<PlantExtended | null>(MEDICINAL_PLANTS[0]);

  // Immersive media fullscreen capability
  const [isFullscreenMedia, setIsFullscreenMedia] = useState<boolean>(false);
  const [fullscreenType, setFullscreenType] = useState<'both' | '3d' | 'photo'>('both');

  // React Refs for auto scroll
  const plantDetailsRef = useRef<HTMLDivElement>(null);

  // Toast or certificate state
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Growth stage selection inside database detail preview
  const [dbGrowthStage, setDbGrowthStage] = useState<'Seed' | 'Sprout' | 'Seedling' | 'Vegetative' | 'Flowering' | 'Mature'>('Mature');
  const [atlasSubTab, setAtlasSubTab] = useState<'overview' | 'stages' | 'variations'>('overview');

  // Attempt local session restore on startup
  useEffect(() => {
    const saved = localStorage.getItem('virtual_herbal_session');
    if (saved) {
      try {
        setSession(JSON.parse(saved));
      } catch (e) {
        console.error("Session restore failed", e);
      }
    }
  }, []);

  // Save session helper
  const saveSession = (newSession: UserSession | null) => {
    setSession(newSession);
    if (newSession) {
      localStorage.setItem('virtual_herbal_session', JSON.stringify(newSession));
    } else {
      localStorage.removeItem('virtual_herbal_session');
    }
  };

  const logout = () => {
    saveSession(null);
    setActiveTab('database');
  };

  // Voice Assistant Unified Speech Synthesis State Engine
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isSpeakingPaused, setIsSpeakingPaused] = useState<boolean>(false);
  const [activeSpeechKey, setActiveSpeechKey] = useState<string | null>(null);
  const [activeSpeechStep, setActiveSpeechStep] = useState<number>(-2); // legacy support for steps
  const [activeSpeechPlant, setActiveSpeechPlant] = useState<string | null>(null);
  const [voiceVoice, setVoiceVoice] = useState<'calm' | 'nurturing' | 'professional'>('calm');

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsSpeakingPaused(false);
    setActiveSpeechKey(null);
    setActiveSpeechStep(-2);
    setActiveSpeechPlant(null);
  };

  const pauseSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsSpeakingPaused(true);
    }
  };

  const resumeSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.resume();
      setIsSpeakingPaused(false);
    }
  };

  const getPlantSpeechSegments = (p: Plant) => {
    const segments: { key: string; text: string; label: string; tab?: 'overview' | 'stages' | 'variations' }[] = [
      {
        key: 'overview-desc',
        label: 'Specimen Overview',
        text: `Overview for ${p.common_name}, botanically known as ${p.botanical_name} from the ${p.family} family. ${p.description}`,
        tab: 'overview'
      },
      {
        key: 'overview-potent',
        label: 'Most Useful Part',
        text: `The most active therapeutic constituents are concentrated in the ${p.most_useful_part}. This part forms the core of its clinical or home healing formulations.`,
        tab: 'overview'
      },
      {
        key: 'overview-parts',
        label: 'Medicinal Parts Breakdown',
        text: `Here is the medicinal breakdown of its anatomical parts. ` + p.useful_parts.map(item => `The ${item.part} is traditionally utilized for ${item.use}`).join('. '),
        tab: 'overview'
      },
      {
        key: 'overview-benefits',
        label: 'Traditional Uses & Clinical Benefits',
        text: `Traditional medicine utilizes ${p.common_name} for the following formulations: ` + p.uses.slice(0, 3).join(', ') + `. Scientifically, its verified physiological actions are: ` + p.benefits.slice(0, 3).join(', '),
        tab: 'overview'
      },
      {
        key: 'overview-climate',
        label: 'Climate & Cultivation Care',
        text: `In nature, this specimen thrives in ${p.climate} climates. To cultivate and care for it successfully: ${p.cultivation}`,
        tab: 'overview'
      },
      {
        key: 'stages-lifecycle',
        label: 'Life-Cycle Developmental Phases',
        text: `Let's look at the developmental growth stages of ${p.common_name}. Its developmental timeline consists of: ` + p.growth_stages_info.map(s => `${s.stage}, which spans about ${s.duration}`).join(', followed by '),
        tab: 'stages'
      },
      {
        key: 'variations-cultivars',
        label: 'Regional Cultivars & Varieties',
        text: `Diverse habitats have fostered regional variations of ${p.common_name}: ` + p.variations.map(v => v.split('(')[0].trim()).join(', and '),
        tab: 'variations'
      }
    ];

    if (p.preparation_guide) {
      segments.push({
        key: 'apothecary-intro',
        label: `Apothecary Recipe: ${p.preparation_guide.title}`,
        text: `Let us explore the traditional apothecary preparation: ${p.preparation_guide.title}.`,
        tab: 'overview'
      });

      p.preparation_guide.instructions.forEach((step, idx) => {
        segments.push({
          key: `apothecary-step-${idx}`,
          label: `Preparation Instruction Step ${idx + 1}`,
          text: `Step ${idx + 1}: ${step}`,
          tab: 'overview'
        });
      });

      segments.push({
        key: 'apothecary-caution',
        label: 'Safe Intake & Dosage Cautions',
        text: `Be sure to observe the safety guidelines and proper intake dosage. ${p.preparation_guide.dosage_and_caution}`,
        tab: 'overview'
      });
    }

    return segments;
  };

  const playSpeechSequence = (plantName: string, title: string, steps: string[], caution: string, startFromIndex = -1) => {
    // Adapter to route legacy calls to playNarratorSequence
    const plant = MEDICINAL_PLANTS.find(p => p.common_name === plantName);
    if (!plant) return;
    
    let key: string | undefined = undefined;
    if (startFromIndex === -1) {
      key = 'apothecary-intro';
    } else if (startFromIndex === steps.length) {
      key = 'apothecary-caution';
    } else {
      key = `apothecary-step-${startFromIndex}`;
    }
    
    playNarratorSequence(plant, key);
  };

  const playNarratorSequence = (plant: Plant, startFromKey?: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert("TTS Speech audio rendering is not fully supported in this browser version. Try opening in a new tab!");
      return;
    }

    // Stop and clear previous speak
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    setIsSpeakingPaused(false);
    setActiveSpeechPlant(plant.common_name);

    const segments = getPlantSpeechSegments(plant);
    
    // Find starting index
    let startIdx = 0;
    if (startFromKey) {
      const idx = segments.findIndex(s => s.key === startFromKey);
      if (idx !== -1) startIdx = idx;
    }

    let currentIndex = startIdx;

    const speakSegment = (idx: number) => {
      // If user stopped or changed plant, abort
      if (idx >= segments.length) {
        setIsSpeaking(false);
        setActiveSpeechKey(null);
        setActiveSpeechStep(-2);
        setActiveSpeechPlant(null);
        return;
      }

      const segment = segments[idx];
      setActiveSpeechKey(segment.key);
      
      // Update legacy index parameters in case some styles depend on them
      if (segment.key.startsWith('apothecary-step-')) {
        const stepNum = parseInt(segment.key.replace('apothecary-step-', ''), 10);
        setActiveSpeechStep(stepNum);
      } else if (segment.key === 'apothecary-caution') {
        setActiveSpeechStep(plant.preparation_guide ? plant.preparation_guide.instructions.length : -2);
      } else if (segment.key === 'apothecary-intro') {
        setActiveSpeechStep(-1);
      } else {
        setActiveSpeechStep(-2);
      }

      // Automatically switch the active sub-tab so the viewport scrolls/visualizes the corresponding tab content
      if (segment.tab) {
        setAtlasSubTab(segment.tab);
      }

      const utterance = new SpeechSynthesisUtterance(segment.text);
      
      // Fine-tune tone depending on character selection
      if (voiceVoice === 'calm') {
        utterance.rate = 0.88; // Relaxing pacing
        utterance.pitch = 1.05; // Gentle tonal resonance
      } else if (voiceVoice === 'nurturing') {
        utterance.rate = 0.83;
        utterance.pitch = 1.15;
      } else if (voiceVoice === 'professional') {
        utterance.rate = 0.96;
        utterance.pitch = 1.0;
      }

      // Voice selection helper if available
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const preferred = voices.find(v => 
          (v.name.includes('Google US English') || v.name.includes('Natural') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Standard-C')) && v.lang.startsWith('en')
        ) || voices.find(v => v.lang.startsWith('en'));
        if (preferred) utterance.voice = preferred;
      }

      utterance.onend = () => {
        setTimeout(() => {
          currentIndex++;
          speakSegment(currentIndex);
        }, 600); // organic breathing delay between instructions
      };

      utterance.onerror = (e) => {
        if (e.error !== 'interrupted') {
          console.error("Speech Synthesis error", e);
          setIsSpeaking(false);
          setActiveSpeechKey(null);
          setActiveSpeechStep(-2);
          setActiveSpeechPlant(null);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakSegment(currentIndex);
  };

  // Clean up speaks on selection / tab changes
  useEffect(() => {
    stopSpeaking();
  }, [selectedPlantDetails]);

  useEffect(() => {
    stopSpeaking();
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeTab]);

  // Extract select unique options for filters
  const uniqueFamilies = Array.from(new Set(MEDICINAL_PLANTS.map((p) => p.family)));
  const uniqueClimates = ['Tropical', 'Semi-Arid', 'Temperate', 'Arid', 'Mediterranean', 'Subtropical'];

  // Apply search and filtering rules
  const filteredPlants = MEDICINAL_PLANTS.filter((plant) => {
    const query = searchQuery.trim().toLowerCase();
    const matchQuery = 
      plant.common_name.toLowerCase().includes(query) ||
      plant.botanical_name.toLowerCase().includes(query) ||
      plant.description.toLowerCase().includes(query) ||
      plant.uses.some((use) => use.toLowerCase().includes(query)) ||
      plant.benefits.some((ben) => ben.toLowerCase().includes(query));

    const matchFamily = filterFamily === 'All' || plant.family === filterFamily;
    
    const matchClimate = filterClimate === 'All' || 
      plant.climate.toLowerCase().includes(filterClimate.toLowerCase());

    return matchQuery && matchFamily && matchClimate;
  });

  const copyReportText = () => {
    const reportText = `Project Title: Virtual Herbal Garden
Project Description: The Virtual Herbal Garden is a web-based educational platform designed to promote awareness of medicinal plants through interactive digital experiences. The system allows users to explore medicinal plants in a virtual environment using 3D visualization technologies. Users can access detailed information including botanical names, medicinal uses, health benefits, cultivation methods, and climate requirements.

Key Features:
- Interactive 3D Plant Exploration with 360° rotation and zoom
- Comprehensive Medicinal Plant Database
- Detailed Botanical and Medicinal Information
- Search and Filter Functionality
- Guided Virtual Garden Tours
- Responsive and User-Friendly Interface
- Growth Stage Visualization
- Educational Learning Environment

Technology Stack:
- Frontend: HTML5, CSS3, JavaScript (ES6+), React 19, TS, Three.js & WebGL
- Backend: Node.js (Express)
- Database: Memory & localState Session Engine
- 3D Visualization: Three.js
- Development Tools: VS Code, Figma`;

    navigator.clipboard.writeText(reportText);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-[#FDFDFB] text-[#2D3321] flex flex-col font-sans">
      
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <header id="main-app-header" className="sticky top-0 z-40 bg-[#FDFDFB] border-b border-[#E8E8E1] px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#7D9D64] rounded-full flex items-center justify-center text-white text-sm">
            🌿
          </div>
          <div>
            <h1 className="text-xl font-light tracking-[0.2em] uppercase text-[#2D3321] leading-none mb-1">
              Verdant
            </h1>
            <span className="text-[9px] font-sans uppercase tracking-[0.1em] text-[#7D9D64] block">
              Virtual Herbal Garden
            </span>
          </div>
        </div>

        {/* Desktop Tabs menu */}
        <nav className="hidden md:flex items-center gap-10 text-xs tracking-widest uppercase text-[#2D3321]">
          <button
            id="tab-database"
            onClick={() => setActiveTab('database')}
            className={`cursor-pointer py-1 transition-all uppercase tracking-widest ${
              activeTab === 'database'
                ? 'text-[#2D3321] border-b border-[#7D9D64] font-medium'
                : 'opacity-50 hover:opacity-150'
            }`}
          >
            Atlas
          </button>
          <button
            id="tab-tours"
            onClick={() => setActiveTab('tours')}
            className={`cursor-pointer py-1 transition-all uppercase tracking-widest ${
              activeTab === 'tours'
                ? 'text-[#2D3321] border-b border-[#7D9D64] font-medium'
                : 'opacity-50 hover:opacity-150'
            }`}
          >
            Tours
          </button>
          <button
            id="tab-garden"
            onClick={() => setActiveTab('garden')}
            className={`cursor-pointer py-1 transition-all uppercase tracking-widest ${
              activeTab === 'garden'
                ? 'text-[#2D3321] border-b border-[#7D9D64] font-medium'
                : 'opacity-50 hover:opacity-150'
            }`}
          >
            My Garden {session && `(${session.myGarden.length})`}
          </button>

          <button
            id="tab-report"
            onClick={() => setActiveTab('report')}
            className={`cursor-pointer py-1 transition-all uppercase tracking-widest ${
              activeTab === 'report'
                ? 'text-[#2D3321] border-b border-[#7D9D64] font-medium'
                : 'opacity-50 hover:opacity-150'
            }`}
          >
            Report
          </button>
        </nav>

        {/* User profile capsule or auth sign-in trigger */}
        <div className="hidden md:flex items-center gap-3">
          {session ? (
            <div className="flex items-center gap-3.5 bg-[#F4F4ED] border border-[#E8E8E1] rounded-full py-2 px-4">
              <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5C634F]">{session.username}</span>
              <div className="h-4 w-[1px] bg-[#E8E8E1]"></div>
              <button
                id="logout-btn"
                onClick={logout}
                className="cursor-pointer text-[#5C634F] hover:text-red-650 transition-colors uppercase text-[10px] font-bold"
                title="Disconnect your garden passport"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              id="top-nav-signin-btn"
              onClick={() => setActiveTab('garden')}
              className="px-6 py-2.5 bg-[#2D3321] text-white rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-all font-semibold"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="cursor-pointer md:hidden text-[#2D3321] p-2 hover:bg-[#F4F4ED] rounded-xl"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="md:hidden bg-[#FDFDFB] border-b border-[#E8E8E1] p-6 space-y-2 animate-fade-in shadow-sm z-30">
          <button
            id="m-tab-database"
            onClick={() => { setActiveTab('database'); setMobileMenuOpen(false); }}
            className={`w-full text-left text-xs uppercase tracking-wider p-3 rounded-full block ${activeTab === 'database' ? 'bg-[#2D3321] text-white font-medium' : 'text-[#2D3321]/75 bg-[#F4F4ED]'}`}
          >
            Atlas
          </button>
          <button
            id="m-tab-tours"
            onClick={() => { setActiveTab('tours'); setMobileMenuOpen(false); }}
            className={`w-full text-left text-xs uppercase tracking-wider p-3 rounded-full block ${activeTab === 'tours' ? 'bg-[#2D3321] text-white font-medium' : 'text-[#2D3321]/75 bg-[#F4F4ED]'}`}
          >
            Tours
          </button>
          <button
            id="m-tab-garden"
            onClick={() => { setActiveTab('garden'); setMobileMenuOpen(false); }}
            className={`w-full text-left text-xs uppercase tracking-wider p-3 rounded-full block ${activeTab === 'garden' ? 'bg-[#2D3321] text-white font-medium' : 'text-[#2D3321]/75 bg-[#F4F4ED]'}`}
          >
            My Garden {session && `(${session.myGarden.length})`}
          </button>

          <button
            id="m-tab-report"
            onClick={() => { setActiveTab('report'); setMobileMenuOpen(false); }}
            className={`w-full text-left text-xs uppercase tracking-wider p-3 rounded-full block ${activeTab === 'report' ? 'bg-[#2D3321] text-white font-medium' : 'text-[#2D3321]/75 bg-[#F4F4ED]'}`}
          >
            Report
          </button>
          
          {/* Mobile Profile metadata details */}
          {session ? (
            <div className="border-t border-[#E8E8E1] pt-4 mt-2 flex items-center justify-between">
              <div>
                <span className="text-[9px] text-[#A1A194] block tracking-wide uppercase">Moniker</span>
                <span className="text-sm font-semibold text-[#2D3321]">{session.username}</span>
              </div>
              <button
                id="m-logout-btn"
                onClick={logout}
                className="cursor-pointer text-xs uppercase tracking-widest bg-red-50 text-red-600 border border-red-100 rounded-full py-1.5 px-4 font-semibold"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              id="m-signin-btn"
              onClick={() => { setActiveTab('garden'); setMobileMenuOpen(false); }}
              className="cursor-pointer w-full text-center text-xs uppercase tracking-widest py-3 bg-[#2D3321] text-white rounded-full shadow-sm block font-medium"
            >
              Sign In
            </button>
          )}
        </div>
      )}

      {/* 2. MAIN HUB ROUTING SWITCHBOARD */}
      <main className="flex-grow flex flex-col pt-4">
        
        {/* GATEKEEP AUTHENTICATION BARS FOR CRITICAL STORAGE FEATURES */}
        {(activeTab === 'garden') && !session ? (
          <div className="my-auto">
            <AuthScreen onLoginSuccess={(recovered) => saveSession(recovered)} />
          </div>
        ) : (
          <div className="flex-grow">
            
            {/* TAB A: SPECIMEN ATLAS & DATABASE */}
            {activeTab === 'database' && (
              <div className="w-full max-w-6xl mx-auto px-4 md:px-12 py-8 space-y-8 animate-fade-in" id="database-atlas-container">
                
                {/* Intro greeting */}
                <div className="text-center md:pb-4 max-w-xl mx-auto">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#7D9D64] font-semibold">Verified Ethnobotany Index</span>
                  <h2 className="text-4xl font-serif text-[#2D3321] mt-2 mb-2">
                    Medicinal Plant Atlas
                  </h2>
                  <p className="text-xs text-[#5C634F] leading-relaxed">
                    Explore digital physical plant coordinates, organic gardening requirements, chemical formulas, and procedural growth stage visualizers.
                  </p>
                </div>

                {/* SEARCH AND FILTER SEGMENT BAR */}
                <div className="bg-[#FDFDFB] border border-[#E8E8E1] rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    
                    {/* Search query box */}
                    <div className="col-span-1 md:col-span-6 relative">
                      <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#A1A194]" />
                      <input
                        id="atlas-search-box"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by Common Name, Botanical Name, health benefits or medical usecase..."
                        className="w-full text-[#2D3321] bg-[#F4F4ED] border-none rounded-full py-3 pl-11 pr-5 text-xs focus:ring-1 focus:ring-[#7D9D64] outline-none transition-all"
                      />
                    </div>

                    {/* Family dropdown select */}
                    <div className="col-span-1 md:col-span-3">
                      <select
                        id="filter-dropdown-family"
                        value={filterFamily}
                        onChange={(e) => setFilterFamily(e.target.value)}
                        className="w-full bg-[#F4F4ED] text-[#2D3321] border-none rounded-full py-3 px-5 text-xs outline-none focus:ring-1 focus:ring-[#7D9D64] transition-all cursor-pointer"
                      >
                        <option value="All">All Families (Lamiaceae, Asteraceae etc.)</option>
                        {uniqueFamilies.map((fam) => (
                          <option key={fam} value={fam}>{fam}</option>
                        ))}
                      </select>
                    </div>

                    {/* Climate dropdown select */}
                    <div className="col-span-1 md:col-span-3">
                      <select
                        id="filter-dropdown-climate"
                        value={filterClimate}
                        onChange={(e) => setFilterClimate(e.target.value)}
                        className="w-full bg-[#F4F4ED] text-[#2D3321] border-none rounded-full py-3 px-5 text-xs outline-none focus:ring-1 focus:ring-[#7D9D64] transition-all cursor-pointer"
                      >
                        <option value="All">All Climate Requirements</option>
                        {uniqueClimates.map((cli) => (
                          <option key={cli} value={cli}>{cli}</option>
                        ))}
                      </select>
                    </div>

                  </div>

                  {/* Filter results information feed */}
                  <div className="flex items-center justify-between text-[11px] text-[#5C634F] border-t border-[#E8E8E1] pt-4">
                    <span>Showing <strong className="text-[#2D3321]">{filteredPlants.length}</strong> matching medicinal specimen records</span>
                    {(searchQuery || filterFamily !== 'All' || filterClimate !== 'All') && (
                      <button
                        id="clear-atlas-filters"
                        onClick={() => {
                          setSearchQuery('');
                          setFilterFamily('All');
                          setFilterClimate('All');
                        }}
                        className="cursor-pointer text-[#7D9D64] hover:text-[#2D3321] font-semibold underline decoration-dotted"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>
                </div>

                {/* MASTER BOARD (SINGLE STREAM DETAILED PANEL) */}
                <div className="max-w-4xl mx-auto w-full space-y-6">
                  
                  {/* CENTRAL SHELF: LIST OF MATCHED HERBS */}
                  <div className="space-y-6">
                    {filteredPlants.length === 0 ? (
                      <div className="bg-[#F8F9F4] border border-[#E8E8E1] rounded-3xl p-8 text-center text-[#A1A194]">
                        <AlertTriangle className="w-8 h-8 mx-auto text-[#7D9D64] mb-2" />
                        No herbal matches found inside current database catalog for selection parameters.
                      </div>
                    ) : (
                      filteredPlants.map((plant) => {
                        const isSelected = selectedPlantDetails?.common_name === plant.common_name;
                        return (
                          <div
                            key={plant.common_name}
                            id={`atlas-card-${plant.common_name}`}
                            onClick={() => {
                              if (isSelected) {
                                setSelectedPlantDetails(null);
                              } else {
                                setSelectedPlantDetails(plant);
                                setDbGrowthStage('Mature'); // default back to mature on newly select
                              }
                            }}
                            className={`border rounded-3xl p-6 md:p-8 transition-all duration-350 cursor-pointer flex flex-col justify-between ${
                              isSelected 
                                ? 'border-[#2D3321] bg-[#FDFDFB] shadow-md ring-1 ring-[#2D3321]/15' 
                                : 'border-[#E8E8E1] bg-[#FDFDFB] hover:border-[#7D9D64] hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-serif text-xl text-[#2D3321] font-medium font-serif">
                                  {plant.common_name}
                                </h3>
                                <span className="text-sm italic text-[#5C634F] block mt-1">
                                  {plant.botanical_name}
                                </span>
                              </div>

                              <span className="text-xs uppercase tracking-wide font-sans py-1.5 px-3.5 bg-[#F4F4ED] text-[#7D9D64] border border-[#E8E8E1] rounded-full leading-none">
                                {plant.family}
                              </span>
                            </div>

                            <p className={`text-xs text-[#5C634F] leading-relaxed mt-3 ${isSelected ? '' : 'line-clamp-2'}`}>
                              {plant.description}
                            </p>

                            {!isSelected && (
                              <div className="flex flex-wrap gap-1 mt-4 pt-3 border-t border-dashed border-[#E8E8E1]">
                                <span className="text-[9px] uppercase tracking-wider bg-[#F4F4ED] text-[#5C634F] border border-[#E8E8E1] rounded-full py-1 px-3">
                                  🌡️ {plant.climate.split('.')[0]}
                                </span>
                              </div>
                            )}

                            {/* Detailed inline interactive showcase when clicked */}
                            {isSelected && (
                              <div 
                                className="mt-8 pt-8 border-t border-[#E8E8E1] space-y-6 animate-fade-in text-left cursor-default w-full"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {/* Media Showcase Header */}
                                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-[#E8E8E1] pb-4 mb-2">
                                  <div>
                                    <span className="text-[10px] text-[#7D9D64] uppercase tracking-widest font-bold">Dual Interactive Media Showcase</span>
                                    <p className="text-xs text-[#5C634F] italic font-sans mt-0.5">
                                      Interactive 3D structural model paired with natural heritage camera documentation
                                    </p>
                                  </div>
                                  
                                  <button
                                    id="btn-trigger-immersive"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setFullscreenType('both');
                                      setIsFullscreenMedia(true);
                                    }}
                                    className="cursor-pointer bg-[#7D9D64] hover:bg-[#2D3321] text-white rounded-full py-2 px-4 text-[10px] uppercase tracking-wider font-bold shadow-sm transition-all flex items-center gap-1.5"
                                  >
                                    <Maximize2 className="w-3.5 h-3.5 text-white" /> Immersive Fullscreen Mode
                                  </button>
                                </div>

                                {/* Media Showcase Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  {/* Left: 3D interactive model canvas */}
                                  <div className="relative h-[320px] rounded-3xl overflow-hidden border border-[#E8E8E1] bg-[#F8F9F4] flex flex-col group/canvas">
                                    <ThreePlantCanvas
                                      plant={plant}
                                      growthStage={dbGrowthStage}
                                    />
                                    {/* Floating expand 3D button */}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setFullscreenType('3d');
                                        setIsFullscreenMedia(true);
                                      }}
                                      className="absolute top-4 right-4 bg-white/95 hover:bg-[#2D3321] text-[#2D3321] hover:text-white p-2 rounded-full shadow-md z-20 transition-all flex items-center justify-center cursor-pointer"
                                      title="Expand 3D Model Fullscreen"
                                    >
                                      <Maximize2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  {/* Right: Camera Photo View */}
                                  <div className="relative h-[320px] rounded-3xl overflow-hidden border border-[#E8E8E1] bg-[#F8F9F4] flex flex-col group/photo">
                                    <img
                                      src={REAL_PLANT_PHOTOS[plant.common_name]}
                                      alt={`Real-life camera photograph of ${plant.common_name} medicinal plant`}
                                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    {/* Floating expand Photo button */}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setFullscreenType('photo');
                                        setIsFullscreenMedia(true);
                                      }}
                                      className="absolute top-4 right-4 bg-white/95 hover:bg-[#2D3321] text-[#2D3321] hover:text-white p-2 rounded-full shadow-md z-20 transition-all flex items-center justify-center cursor-pointer"
                                      title="Expand Real-life Photograph Fullscreen"
                                    >
                                      <Maximize2 className="w-3.5 h-3.5" />
                                    </button>
                                    {/* Ambient shading gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                                    {/* Status tag */}
                                    <span className="absolute top-4 left-4 bg-[#7D9D64] text-white text-[9px] uppercase tracking-wider font-bold py-1.5 px-3 rounded-full shadow-md flex items-center gap-1.5 pointer-events-none">
                                      📸 Real Heritage Photograph
                                    </span>
                                    {/* Text Overlay */}
                                    <div className="absolute bottom-4 left-4 right-4 text-white z-10 pointer-events-none">
                                      <h4 className="text-sm font-serif font-semibold tracking-tight text-white flex items-center gap-1.5">
                                        {plant.common_name} Natural Habitat
                                      </h4>
                                      <p className="text-[10px] text-gray-200 font-sans mt-0.5 leading-relaxed">
                                        Camera documentation of original leaf layout and coloring under natural atmospheric environments
                                      </p>
                                      {REAL_PLANT_SOURCES[plant.common_name] && (
                                        <a
                                          href={REAL_PLANT_SOURCES[plant.common_name]}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 mt-2 text-[9px] font-sans font-medium text-[#cbeab5] hover:text-white transition-colors underline decoration-dotted bg-black/40 py-1 px-2.5 rounded-md hover:bg-black/60 pointer-events-auto"
                                          onClick={(e) => {
                                            e.stopPropagation(); // preserve redirection click
                                          }}
                                        >
                                          Ref Source Page 🌐
                                        </a>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                {/* AI Voice Assistant Master Narration Board */}
                                <div className="bg-gradient-to-r from-[#FAF8F5] to-[#F1ECE1] border border-[#EBE5D8] rounded-3xl p-5 shadow-xs space-y-3.5 text-left transition-all">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7DECD] pb-2.5">
                                    <div className="flex items-center gap-2.5">
                                      <div className="w-9 h-9 rounded-full bg-[#7D9D64]/10 border border-[#7D9D64]/25 flex items-center justify-center text-lg shadow-2xs">
                                        🎙️
                                      </div>
                                      <div>
                                        <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider">Expert Botanical voice guide</span>
                                        <h4 className="font-serif text-sm font-semibold text-[#2D3321]">{plant.common_name} Companion Monograph Narrator</h4>
                                      </div>
                                    </div>
                                    
                                    {/* Action Player Deck */}
                                    <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                                      {/* Voice Selection */}
                                      <div className="flex bg-[#EBE5D8]/60 rounded-xl p-0.5 text-[9.5px] font-semibold border border-[#DECEB6]">
                                        {(['calm', 'nurturing', 'professional'] as const).map((v) => (
                                          <button
                                            key={v}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setVoiceVoice(v);
                                            }}
                                            className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                                              voiceVoice === v 
                                                ? 'bg-[#2D3321] text-white font-bold shadow-xs' 
                                                : 'text-[#8C8471] hover:text-[#2D3321]'
                                            }`}
                                          >
                                            {v === 'calm' ? '🌿 Calm' : v === 'nurturing' ? '🍯 Warm' : '🎓 Clear'}
                                          </button>
                                        ))}
                                      </div>

                                      <div className="flex items-center gap-1.5">
                                        {isSpeaking && activeSpeechPlant === plant.common_name ? (
                                          <>
                                            {isSpeakingPaused ? (
                                              <button
                                                onClick={(e) => { e.stopPropagation(); resumeSpeaking(); }}
                                                className="cursor-pointer p-2.5 rounded-full bg-[#7D9D64] text-white hover:bg-[#6C8D54] transition shadow-xs"
                                                title="Resume Commentary"
                                              >
                                                <Play size={12} className="fill-current text-white w-3 h-3" />
                                              </button>
                                            ) : (
                                              <button
                                                onClick={(e) => { e.stopPropagation(); pauseSpeaking(); }}
                                                className="cursor-pointer p-2.5 rounded-full bg-white text-[#2D3321] hover:bg-[#FAF8F5] border border-[#DECEB6] transition shadow-xs"
                                                title="Pause Commentary"
                                              >
                                                <Pause size={12} className="fill-current text-[#2D3321] w-3 h-3" />
                                              </button>
                                            )}
                                            <button
                                              onClick={(e) => { e.stopPropagation(); stopSpeaking(); }}
                                              className="cursor-pointer p-2.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-100"
                                              title="Stop Voice Guide"
                                            >
                                              <Square size={10} className="fill-current text-red-600 w-2.5 h-2.5" />
                                            </button>
                                          </>
                                        ) : (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              playNarratorSequence(plant, 'overview-desc');
                                            }}
                                            className="cursor-pointer flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-[#2D3321] text-white text-xs font-bold hover:bg-[#3D4530] transition shadow-xs animate-pulse"
                                          >
                                            <Volume2 size={13.5} className="text-[#b6e297] w-3.5 h-3.5" />
                                            <span>Read Full Profile</span>
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Assistant speaking monitor / timeline display */}
                                  <div className="bg-white/80 border border-[#FAF7F2] rounded-2xl p-3 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      {isSpeaking && activeSpeechPlant === plant.common_name ? (
                                        <div className="flex items-end gap-[3px] h-4.5 px-1 shrink-0">
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full h-2 animate-voice-1"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full h-3 animate-voice-2"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full h-1.5 animate-voice-3"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full h-3.5 animate-voice-4"></span>
                                        </div>
                                      ) : (
                                        <Headphones size={15} className="text-[#8C8471] shrink-0" />
                                      )}
                                      <div className="min-w-0">
                                        <span className="block text-[8px] font-sans text-[#8C8471] font-bold uppercase tracking-wider">Currently Explaining</span>
                                        <span className="text-[11px] text-[#2D3321] font-medium block truncate">
                                          {isSpeaking && activeSpeechPlant === plant.common_name ? (
                                            isSpeakingPaused 
                                              ? `Paused: ${getPlantSpeechSegments(plant).find(s => s.key === activeSpeechKey)?.label || 'Reading'}`
                                              : `Listening to: ${getPlantSpeechSegments(plant).find(s => s.key === activeSpeechKey)?.label || 'Overview'}`
                                          ) : (
                                            "Companion idle • Click 'Read Full Profile' or click any highlighted card below to start vocal narrative."
                                          )}
                                        </span>
                                      </div>
                                    </div>

                                    {/* Timeline percentage bar */}
                                    {isSpeaking && activeSpeechPlant === plant.common_name && (
                                      <div className="hidden sm:flex items-center gap-1.5 shrink-0 text-[10px] font-mono text-[#5C634F]">
                                        <span>
                                          {Math.round(((getPlantSpeechSegments(plant).findIndex(s => s.key === activeSpeechKey) + 1) / getPlantSpeechSegments(plant).length) * 100)}%
                                        </span>
                                        <div className="w-16 h-1.5 bg-[#FAF7F2] border border-[#DECEB6] rounded-full overflow-hidden shrink-0">
                                          <div 
                                            className="h-full bg-[#7D9D64] rounded-full transition-all duration-300"
                                            style={{ width: `${((getPlantSpeechSegments(plant).findIndex(s => s.key === activeSpeechKey) + 1) / getPlantSpeechSegments(plant).length) * 100}%` }}
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Rich Educational In-Page Tab Navigation */}
                                <div className="flex border border-[#E8E8E1] p-1.5 rounded-2xl bg-[#F4F4ED] gap-1">
                                  {(['overview', 'stages', 'variations'] as const).map((tab) => (
                                    <button
                                      key={tab}
                                      id={`atlas-subtab-btn-${tab}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setAtlasSubTab(tab);
                                      }}
                                      className={`cursor-pointer flex-1 text-center py-2.5 px-3 rounded-xl text-[10px] uppercase tracking-wider font-semibold transition-all duration-200 ${
                                        atlasSubTab === tab
                                          ? 'bg-[#2D3321] text-white shadow-md'
                                          : 'text-[#5C634F] hover:text-[#2D3321] hover:bg-white/40'
                                      }`}
                                    >
                                      {tab === 'overview' && '🌿 Overview & Parts'}
                                      {tab === 'stages' && '📈 Growth Stages'}
                                      {tab === 'variations' && '🧬 Cultivars & Varieties'}
                                    </button>
                                  ))}
                                </div>

                                {/* Plant anatomical facts glossary sheets */}
                                <div className="space-y-6 pt-2">
                                  
                                  {/* TAB 1: OVERVIEW & PARTS */}
                                  {atlasSubTab === 'overview' && (
                                    <div className="space-y-5 animate-fade-in text-left">
                                      {/* Description */}
                                      {(() => {
                                        const isDescSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'overview-desc';
                                        return (
                                          <div 
                                            onClick={() => playNarratorSequence(plant, 'overview-desc')}
                                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                                              isDescSpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] shadow-md ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                                : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                            }`}
                                          >
                                            <div className="flex justify-between items-center mb-1">
                                              <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Specimen Overview</span>
                                              {isDescSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                            </div>
                                            <p className="text-xs text-[#5C634F] leading-relaxed mt-1 text-justify">
                                              {plant.description}
                                            </p>
                                          </div>
                                        );
                                      })()}

                                      {/* Highlight of Most Useful Part */}
                                      {(() => {
                                        const isPotentSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'overview-potent';
                                        return (
                                          <div 
                                            onClick={() => playNarratorSequence(plant, 'overview-potent')}
                                            className={`border rounded-2xl p-4 flex items-start gap-3 shadow-sm text-left transition-all cursor-pointer ${
                                              isPotentSpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                                : 'bg-[#7D9D64]/10 border-[#7D9D64]/20 hover:bg-[#7D9D64]/20'
                                            }`}
                                          >
                                            <div className="text-xl mt-0.5" id="potency-star">⭐</div>
                                            <div className="space-y-1 text-left flex-1">
                                              <div className="flex justify-between items-center">
                                                <span className="block text-[9px] uppercase tracking-widest text-[#7D9D64] font-bold font-sans">Most Active & Potent Botanical Part</span>
                                                {isPotentSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                              </div>
                                              <span className="font-serif text-sm font-semibold text-[#2D3321] block font-serif">
                                                {plant.most_useful_part}
                                              </span>
                                              <p className="text-[11px] text-[#5C634F] leading-relaxed text-left">
                                                For {plant.common_name}, the primary therapeutic active constituents are concentrated inside the <strong className="text-[#2D3321]">{plant.most_useful_part}</strong>, which forms the core of its clinical or home healing formulations.
                                              </p>
                                            </div>
                                          </div>
                                        );
                                      })()}

                                      {/* Anatomical Parts Breakdown */}
                                      {(() => {
                                        const isPartsSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'overview-parts';
                                        return (
                                          <div 
                                            onClick={() => playNarratorSequence(plant, 'overview-parts')}
                                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                                              isPartsSpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                                : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                            }`}
                                          >
                                            <div className="flex justify-between items-center mb-2.5">
                                              <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Medicinal Parts Breakdown</span>
                                              {isPartsSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                              {plant.useful_parts.map((item, id) => {
                                                const isMostPotent = item.part.toLowerCase().includes(plant.most_useful_part.toLowerCase()) || 
                                                                     plant.most_useful_part.toLowerCase().includes(item.part.toLowerCase());
                                                return (
                                                  <div 
                                                    key={id} 
                                                    className={`p-3.5 rounded-2xl border transition-all text-left ${
                                                      isMostPotent 
                                                        ? 'bg-[#F2F7ED] border-[#7D9D64]/30 shadow-sm ring-1 ring-[#7D9D64]/15' 
                                                        : 'bg-[#FDFDFB] border-[#E8E8E1]'
                                                    }`}
                                                  >
                                                    <div className="flex items-center gap-1.5 justify-between mb-1.5">
                                                      <span className="text-xs font-semibold text-[#2D3321] font-sans uppercase tracking-wider flex items-center gap-1">
                                                        {isMostPotent ? '🌟' : '🔸'} {item.part}
                                                      </span>
                                                      {isMostPotent && (
                                                        <span className="text-[8px] bg-[#7D9D64] text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                          Most Useful
                                                        </span>
                                                      )}
                                                    </div>
                                                    <p className="text-[11px] text-[#5C634F] leading-relaxed">
                                                      {item.use}
                                                    </p>
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          </div>
                                        );
                                      })()}

                                      {/* Uses & Benefits Grid */}
                                      {(() => {
                                        const isBenefitsSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'overview-benefits';
                                        return (
                                          <div 
                                            onClick={() => playNarratorSequence(plant, 'overview-benefits')}
                                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                                              isBenefitsSpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                                : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                            }`}
                                          >
                                            <div className="flex justify-between items-center mb-2.5">
                                              <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Traditional Formulations & Technical Benefits</span>
                                              {isBenefitsSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                              <div className="bg-[#FAFAF7] border border-[#E8E8E1] rounded-3xl p-5 text-left">
                                                <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider mb-3">🌿 Common Traditional Formulations</span>
                                                <ul className="space-y-2.5">
                                                  {plant.uses.map((use, i) => (
                                                    <li key={i} className="text-xs text-[#5C634F] flex gap-2 items-start leading-tight">
                                                      <span className="text-[#7D9D64] font-bold shrink-0">•</span>
                                                      <span>{use}</span>
                                                    </li>
                                                  ))}
                                                </ul>
                                              </div>

                                              <div className="bg-[#FAFAF7] border border-[#E8E8E1] rounded-3xl p-5 text-left">
                                                <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider mb-3">🧬 Proven Therapeutic Actions</span>
                                                <ul className="space-y-2.5">
                                                  {plant.benefits.map((ben, i) => (
                                                    <li key={i} className="text-xs text-[#5C634F] flex gap-2 items-start leading-tight">
                                                      <span className="text-[#7D9D64] font-bold shrink-0">•</span>
                                                      <span>{ben}</span>
                                                    </li>
                                                  ))}
                                                </ul>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })()}

                                      {/* Home Apothecary Preparation Guide */}
                                      {plant.preparation_guide && (
                                        <div className="bg-[#FAF7F2] border border-[#EBE5D8] rounded-3xl p-6 text-left shadow-sm space-y-4">
                                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EBE5D8] pb-3">
                                            <div className="flex items-center gap-2">
                                              <span className="text-xl">🧪</span>
                                              <div>
                                                <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider">Apothecary Recipe & Preparation</span>
                                                <h4 className="font-serif text-sm font-semibold text-[#2D3321]">{plant.preparation_guide.title}</h4>
                                              </div>
                                            </div>
                                          </div>

                                          {/* Mini voice assistant control bar */}
                                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/70 border border-[#EBE5D8] rounded-2xl p-3 shadow-xs">
                                            <div className="flex items-center gap-2">
                                              {isSpeaking && activeSpeechPlant === plant.common_name && (activeSpeechKey === 'apothecary-intro' || activeSpeechKey?.startsWith('apothecary-step-')) ? (
                                                <div className="flex items-end gap-[3px] h-4 px-1 shrink-0">
                                                  <span className="w-[3px] bg-[#7D9D64] rounded-full h-1 animate-voice-1"></span>
                                                  <span className="w-[3px] bg-[#7D9D64] rounded-full h-3 animate-voice-2"></span>
                                                  <span className="w-[3px] bg-[#7D9D64] rounded-full h-1.5 animate-voice-3"></span>
                                                  <span className="w-[3px] bg-[#7D9D64] rounded-full h-2 animate-voice-4"></span>
                                                </div>
                                              ) : (
                                                <Headphones size={15} className="text-[#8C8471] shrink-0" />
                                              )}
                                              <div>
                                                <span className="block text-[9px] font-sans text-[#8C8471] font-bold uppercase tracking-wider">Apothecary Reader</span>
                                                <span className="text-[11px] text-[#5C634F] font-medium">
                                                  {isSpeaking && activeSpeechPlant === plant.common_name && (activeSpeechKey === 'apothecary-intro' || activeSpeechKey?.startsWith('apothecary-step-')) ? (
                                                    isSpeakingPaused ? "Reading Paused" : "Speaking Guide..."
                                                  ) : (
                                                    "Listen to active guide"
                                                  )}
                                                </span>
                                              </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                                              {/* Voice character selection pills */}
                                              <div className="flex bg-[#F4F4ED] rounded-lg p-0.5 text-[9px] font-medium border border-[#E8E8E1]">
                                                {(['calm', 'nurturing', 'professional'] as const).map((v) => (
                                                  <button
                                                    key={v}
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      setVoiceVoice(v);
                                                    }}
                                                    className={`px-2 py-1 rounded-md transition-all ${
                                                      voiceVoice === v 
                                                        ? 'bg-[#7D9D64] text-white font-bold shadow-2xs' 
                                                        : 'text-[#8C8471] hover:text-[#2D3321]'
                                                    }`}
                                                  >
                                                    {v === 'calm' ? '🌿 Calm' : v === 'nurturing' ? '🍯 Warm' : '🎓 Clear'}
                                                  </button>
                                                ))}
                                              </div>

                                              {/* Control actions */}
                                              <div className="flex items-center gap-1">
                                                {isSpeaking && activeSpeechPlant === plant.common_name && (activeSpeechKey === 'apothecary-intro' || activeSpeechKey?.startsWith('apothecary-step-') || activeSpeechKey === 'apothecary-caution') ? (
                                                  <>
                                                    {isSpeakingPaused ? (
                                                      <button
                                                        onClick={(e) => { e.stopPropagation(); resumeSpeaking(); }}
                                                        className="p-1.5 rounded-full bg-[#7D9D64] text-white hover:bg-[#6C8D54] transition shadow-xs"
                                                        title="Resume Audio"
                                                      >
                                                        <Play size={11} className="fill-current text-white w-2.5 h-2.5" />
                                                      </button>
                                                    ) : (
                                                      <button
                                                        onClick={(e) => { e.stopPropagation(); pauseSpeaking(); }}
                                                        className="p-1.5 rounded-full bg-[#EBE5D8] text-[#2D3321] hover:bg-[#E2D9C8] transition shadow-xs"
                                                        title="Pause Audio"
                                                      >
                                                        <Pause size={11} className="fill-current text-[#2D3321] w-2.5 h-2.5" />
                                                      </button>
                                                    )}
                                                    <button
                                                      onClick={(e) => { e.stopPropagation(); stopSpeaking(); }}
                                                      className="p-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-100"
                                                      title="Stop Audio"
                                                    >
                                                      <Square size={9} className="fill-current text-red-600 w-2 h-2" />
                                                    </button>
                                                  </>
                                                ) : (
                                                  <button
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      playNarratorSequence(plant, 'apothecary-intro');
                                                    }}
                                                    className="flex items-center gap-1 pl-3 pr-4 py-1.5 rounded-full bg-[#7D9D64] text-white text-xs font-semibold hover:bg-[#6C8D54] transition shadow-xs"
                                                  >
                                                    <Volume2 size={12} className="animate-pulse w-3 h-3" />
                                                    <span>Listen</span>
                                                  </button>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                          
                                          <div className="space-y-3">
                                            <span className="block text-[10px] font-sans text-[#8C8471] font-semibold uppercase tracking-wider">Step-by-Step Instructions (Click step to read starts from there):</span>
                                            <ol className="space-y-2.5">
                                              {plant.preparation_guide.instructions.map((step, idx) => {
                                                const isCurrentlySpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === `apothecary-step-${idx}`;
                                                return (
                                                  <li 
                                                    key={idx} 
                                                    onClick={() => playNarratorSequence(plant, `apothecary-step-${idx}`)}
                                                    className={`text-xs text-[#5C634F] flex gap-3 items-start leading-relaxed p-2.5 rounded-2xl border transition-all cursor-pointer ${
                                                      isCurrentlySpoken 
                                                        ? 'bg-[#EAF2E4] border-[#7D9D64] text-[#2D3321] font-medium shadow-2xs translate-x-1' 
                                                        : 'bg-transparent border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                                    }`}
                                                  >
                                                    <span className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold shrink-0 mt-0.5 transition-colors ${
                                                      isCurrentlySpoken 
                                                        ? 'bg-[#7D9D64] text-white animate-pulse' 
                                                        : 'bg-[#7D9D64]/10 text-[#7D9D64]'
                                                    }`}>
                                                      {idx + 1}
                                                    </span>
                                                    <span className="flex-1">{step}</span>
                                                    {isCurrentlySpoken && (
                                                      <Volume2 size={12} className="text-[#7D9D64] shrink-0 mt-1 animate-bounce w-3 h-3" />
                                                    )}
                                                  </li>
                                                );
                                              })}
                                            </ol>
                                          </div>

                                          {(() => {
                                            const isCautionSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'apothecary-caution';
                                            return (
                                              <div 
                                                onClick={() => playNarratorSequence(plant, 'apothecary-caution')}
                                                className={`border rounded-2xl p-4 space-y-1 transition-all cursor-pointer ${
                                                  isCautionSpoken 
                                                    ? 'bg-amber-50 border-amber-300 shadow-2xs translate-x-1' 
                                                    : 'bg-white/60 border-[#EBE5D8]/60 hover:bg-white/90 hover:border-amber-100'
                                                }`}
                                              >
                                                <div className="flex justify-between items-center">
                                                  <span className="block text-[10px] font-sans text-red-700 font-bold uppercase tracking-wider">⚠️ Intake Dosage & Safe Usage</span>
                                                  {isCautionSpoken && <Volume2 size={12} className="text-amber-600 animate-pulse w-3 h-3" />}
                                                </div>
                                                <p className="text-xs text-[#5C634F] leading-relaxed">
                                                  {plant.preparation_guide.dosage_and_caution}
                                                </p>
                                              </div>
                                            );
                                          })()}
                                        </div>
                                      )}

                                      {/* Climate & Cultivation requirements */}
                                      {(() => {
                                        const isClimateSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'overview-climate';
                                        return (
                                          <div 
                                            onClick={() => playNarratorSequence(plant, 'overview-climate')}
                                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                                              isClimateSpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                                : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                            }`}
                                          >
                                            <div className="flex justify-between items-center mb-2">
                                              <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Climate & Cultivation Parameters</span>
                                              {isClimateSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                              <div className="text-left">
                                                <span className="block text-[9px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Climate Requirements</span>
                                                <p className="text-xs text-[#5C634F] mt-1 leading-relaxed space-y-1">
                                                  {plant.climate}
                                                </p>
                                              </div>
                                              <div className="text-left">
                                                <span className="block text-[9px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Cultivation Care</span>
                                                <p className="text-xs text-[#5C634F] mt-1 leading-relaxed space-y-1">
                                                  {plant.cultivation}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })()}
                                    </div>
                                  )}

                                  {/* TAB 2: GROWTH STAGES */}
                                  {atlasSubTab === 'stages' && (
                                    (() => {
                                      const isLifecycleSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'stages-lifecycle';
                                      return (
                                        <div 
                                          onClick={() => playNarratorSequence(plant, 'stages-lifecycle')}
                                          className={`space-y-5 animate-fade-in text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                            isLifecycleSpoken 
                                              ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                              : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                          }`}
                                        >
                                          <div className="flex justify-between items-center">
                                            <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Life-Cycle Developmental Phases</span>
                                            {isLifecycleSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                          </div>
                                          <p className="text-xs text-[#5C634F] leading-relaxed mt-1">
                                            Biological plants undergo major morphological variations and cellular stages, directly affecting their medical essential oil and secondary metabolite yields. Follow the cycle timeline below for <strong className="text-[#2D3321]">{plant.common_name}</strong>.
                                          </p>

                                          <div className="relative pl-6 border-l-2 border-[#E8E8E1] space-y-6 ml-2 my-4">
                                            {plant.growth_stages_info.map((info, idx) => {
                                              return (
                                                <div key={idx} className="relative group">
                                                  {/* Timeline Bullet node */}
                                                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-[#7D9D64] bg-white flex items-center justify-center text-[9px] font-bold text-[#2D3321] group-hover:scale-105 transition-transform shadow-sm">
                                                    {idx + 1}
                                                  </div>

                                                  <div className="text-left">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                      <h5 className="text-xs font-bold text-[#2D3321] font-sans uppercase tracking-wider">
                                                        {info.stage}
                                                      </h5>
                                                      <span className="text-[9px] uppercase tracking-wider bg-[#F4F4ED] text-[#7D9D64] border border-[#E8E8E1] rounded-full py-0.5 px-2.5 font-semibold leading-none opacity-90">
                                                        🕒 {info.duration}
                                                      </span>
                                                    </div>
                                                    <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed text-justify">
                                                      {info.description}
                                                    </p>
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>

                                          {/* Interactive sandbox tips */}
                                          <div className="p-4 bg-[#F2F7ED] border border-[#7D9D64]/20 rounded-2xl flex gap-3 shadow-inner">
                                            <div className="text-xl">🪴</div>
                                            <p className="text-[11px] text-[#5C634F] leading-normal text-left">
                                              <strong>Gardening Sandbox Sync:</strong> Each of these development stages are simulated in real-time inside your <strong>My Garden</strong> dashboard portal. Open the sanctuary tab, sow custom container seeds, and trigger water feeds to help sprouts grow into mature blossoming herbs!
                                            </p>
                                          </div>
                                        </div>
                                      );
                                    })()
                                  )}

                                  {/* TAB 3: VARIATIONS & CULTIVARS */}
                                  {atlasSubTab === 'variations' && (
                                    (() => {
                                      const isVariationsSpoken = isSpeaking && activeSpeechPlant === plant.common_name && activeSpeechKey === 'variations-cultivars';
                                      return (
                                        <div 
                                          onClick={() => playNarratorSequence(plant, 'variations-cultivars')}
                                          className={`space-y-5 animate-fade-in text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                            isVariationsSpoken 
                                              ? 'bg-[#EAF2E4] border-[#7D9D64] ring-1 ring-[#7D9D64]/15 scale-[1.01]' 
                                              : 'border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                          }`}
                                        >
                                          <div className="flex justify-between items-center">
                                            <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Cultivars & Regional Varieties</span>
                                            {isVariationsSpoken && <Volume2 size={12} className="text-[#7D9D64] animate-pulse" />}
                                          </div>
                                          <p className="text-xs text-[#5C634F] leading-relaxed mt-1">
                                            Diverse climates and soil types have fostered unique varieties of <strong className="text-[#2D3321]">{plant.common_name}</strong> across regions, differing in leaf shape, scent profiles, and active chemical concentrations.
                                          </p>

                                          <div className="grid grid-cols-1 gap-3.5">
                                            {plant.variations.map((variant, idx) => {
                                              const parts = variant.split('(');
                                              const title = parts[0].trim();
                                              const desc = parts[1] ? parts[1].replace(')', '') : '';

                                              return (
                                                <div key={idx} className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E1] hover:border-[#7D9D64]/45 transition-all shadow-sm flex items-start gap-4">
                                                  <div className="w-8 h-8 rounded-full bg-white border border-[#E8E8E1] flex items-center justify-center shrink-0 shadow-inner text-xs">
                                                    🍃
                                                  </div>
                                                  <div className="text-left">
                                                    <h5 className="text-xs font-bold text-[#2D3321] font-sans uppercase tracking-[0.05em]">
                                                      {title}
                                                    </h5>
                                                    {desc && (
                                                      <p className="text-xs text-[#5C634F] mt-1 leading-relaxed text-justify">
                                                        {desc}
                                                      </p>
                                                    )}
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>

                                          <div className="p-4 bg-[#F4F4ED] rounded-2xl border border-[#E8E8E1] text-[10px] text-[#5C634F] space-y-2.5 text-left">
                                            <div>
                                              <span className="font-semibold text-[#2D3321]">Primary Botanical Family Classification:</span> {plant.family}
                                            </div>
                                            <div>
                                              <span className="font-semibold text-[#2D3321]">Image Reference Search Terms:</span> "{plant.image_keywords}"
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })()
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}

                  {/* Redundant details panel hidden because details are fully presented inline inside clicked specimens */}
                  <div ref={plantDetailsRef} className="hidden">
                    {selectedPlantDetails ? (
                      <div className="bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-6 shadow-sm flex flex-col justify-between h-full space-y-6">
                        
                        {/* 3D Scene viewport container */}
                        <div>
                          
                          {/* Title and metadata */}
                          <div className="flex justify-between items-start gap-4 mb-4 border-b border-[#E8E8E1] pb-4">
                            <div>
                              <h3 className="text-2xl font-serif text-[#2D3321] tracking-tight">
                                {selectedPlantDetails.common_name}
                              </h3>
                              <p className="text-xs italic text-[#5C634F] font-sans mt-0.5">
                                {selectedPlantDetails.botanical_name}
                              </p>
                            </div>
                            
                            <div className="text-right">
                              <span className="text-[9px] uppercase tracking-wider text-[#A1A194] block">Taxonomy family</span>
                              <span className="text-xs font-serif text-[#2D3321] font-medium">{selectedPlantDetails.family}</span>
                            </div>
                          </div>

                          {/* Header Bar for Immersive Fullscreen option */}
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-[10px] text-[#5C634F] uppercase tracking-widest font-semibold">Dual Interactive Media Showcase</span>
                            <button
                              id="btn-trigger-immersive"
                              onClick={() => {
                                setFullscreenType('both');
                                setIsFullscreenMedia(true);
                              }}
                              className="cursor-pointer bg-[#7D9D64] hover:bg-[#2D3321] text-white rounded-full py-1.5 px-3.5 text-[9px] uppercase tracking-wider font-bold shadow-sm transition-all flex items-center gap-1.5"
                            >
                              <Maximize2 className="w-3 h-3 text-white" /> Immersive Fullscreen Mode
                            </button>
                          </div>

                          {/* Media Showcase: 3D Model Explorer and Real Botanical Photograph Side-By-Side */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left: Interactive 3D Canvas */}
                            <div className="relative h-[320px] rounded-3xl overflow-hidden border border-[#E8E8E1] bg-[#F8F9F4] flex flex-col group/canvas">
                              <ThreePlantCanvas
                                plant={selectedPlantDetails}
                                growthStage={dbGrowthStage}
                              />
                              {/* Floating expand 3D button */}
                              <button
                                onClick={() => {
                                  setFullscreenType('3d');
                                  setIsFullscreenMedia(true);
                                }}
                                className="absolute top-4 right-12 bg-white/95 hover:bg-[#2D3321] text-[#2D3321] hover:text-white p-2 rounded-full shadow-md z-20 transition-all flex items-center justify-center cursor-pointer"
                                title="Expand 3D Model Fullscreen"
                              >
                                <Maximize2 className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Right: Real Botanical Specimen Photograph */}
                            <div className="relative h-[320px] rounded-3xl overflow-hidden border border-[#E8E8E1] bg-[#F8F9F4] flex flex-col group/photo">
                              <img
                                src={REAL_PLANT_PHOTOS[selectedPlantDetails.common_name]}
                                alt={`Real-life camera photograph of ${selectedPlantDetails.common_name} medicinal plant`}
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              
                              {/* Floating expand Photo button */}
                              <button
                                onClick={() => {
                                  setFullscreenType('photo');
                                  setIsFullscreenMedia(true);
                                }}
                                className="absolute top-4 right-4 bg-white/95 hover:bg-[#2D3321] text-[#2D3321] hover:text-white p-2 rounded-full shadow-md z-20 transition-all flex items-center justify-center cursor-pointer"
                                title="Expand Real-life Photograph Fullscreen"
                              >
                                <Maximize2 className="w-3 h-3" />
                              </button>

                              {/* Soft ambient lighting shadow gradient layer */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                              {/* Corner status label */}
                              <span className="absolute top-4 left-4 bg-[#7D9D64] text-white text-[9px] uppercase tracking-wider font-bold py-1.5 px-3 rounded-full shadow-md flex items-center gap-1.5 pointer-events-none">
                                📸 Real Heritage Photograph
                              </span>

                              {/* Title overlay details */}
                              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                                <h4 className="text-sm font-serif font-semibold tracking-tight text-white flex items-center gap-1.5">
                                  {selectedPlantDetails.common_name} Natural Habitat
                                </h4>
                                <p className="text-[10px] text-gray-200 font-sans mt-0.5 leading-relaxed">
                                  Authentic camera documentation showing natural leaf structure, coloration, and morphological details in wild conditions.
                                </p>
                                {REAL_PLANT_SOURCES[selectedPlantDetails.common_name] && (
                                  <a
                                    href={REAL_PLANT_SOURCES[selectedPlantDetails.common_name]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 mt-2 text-[9px] font-sans font-medium text-[#cbeab5] hover:text-white transition-colors underline decoration-dotted bg-black/40 py-1 px-2.5 rounded-md hover:bg-black/60 pointer-events-auto"
                                    onClick={(e) => {
                                      // stop propagation to prevent full-screen triggers unless they specifically click outside the link
                                      e.stopPropagation();
                                    }}
                                  >
                                    🌐 View Heritage Source Page
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Rich Educational In-Page Tab Navigation */}
                        <div className="flex border-b border-[#E8E8E1] mb-5 mt-2 gap-1 bg-[#F4F4ED] p-1 rounded-xl">
                          {(['overview', 'stages', 'variations'] as const).map((tab) => (
                            <button
                              key={tab}
                              id={`atlas-subtab-btn-${tab}`}
                              onClick={() => setAtlasSubTab(tab)}
                              className={`cursor-pointer flex-1 text-center py-2 px-3 rounded-lg text-[10px] uppercase tracking-wider font-semibold transition-all duration-200 ${
                                atlasSubTab === tab
                                  ? 'bg-[#2D3321] text-white shadow-sm'
                                  : 'text-[#5C634F] hover:text-[#2D3321] hover:bg-[#E8E8E1]/50'
                              }`}
                            >
                              {tab === 'overview' && '🌿 Overview & Parts'}
                              {tab === 'stages' && '📈 Growth Stages'}
                              {tab === 'variations' && '🧬 Cultivars & Varieties'}
                            </button>
                          ))}
                        </div>

                        {/* Plant anatomical facts glossary sheets */}
                        <div className="space-y-6 pt-2">
                          
                          {/* TAB 1: OVERVIEW & PARTS */}
                          {atlasSubTab === 'overview' && (
                            <div className="space-y-5 animate-fade-in">
                              {/* Description */}
                              <div>
                                <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Specimen Overview</span>
                                <p className="text-xs text-[#5C634F] leading-relaxed mt-2 text-justify">
                                  {selectedPlantDetails.description}
                                </p>
                              </div>

                              {/* Highlight of Most Useful Part */}
                              <div className="bg-[#7D9D64]/10 border border-[#7D9D64]/20 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
                                <div className="text-xl mt-0.5" id="potency-star">⭐</div>
                                <div className="space-y-1">
                                  <span className="block text-[9px] uppercase tracking-widest text-[#7D9D64] font-bold font-sans">Most Active & Potent Botanical Part</span>
                                  <span className="font-serif text-sm font-semibold text-[#2D3321] block">
                                    {selectedPlantDetails.most_useful_part}
                                  </span>
                                  <p className="text-[11px] text-[#5C634F] leading-relaxed">
                                    For {selectedPlantDetails.common_name}, the primary therapeutic active constituents are concentrated inside the <strong className="text-[#2D3321]">{selectedPlantDetails.most_useful_part}</strong>, which forms the core of its clinical or home healing formulations.
                                  </p>
                                </div>
                              </div>

                              {/* Anatomical Parts Grid */}
                              <div>
                                <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider mb-2.5">Medicinal Parts Breakdown</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                  {selectedPlantDetails.useful_parts.map((item, id) => {
                                    const isMostPotent = item.part.toLowerCase().includes(selectedPlantDetails.most_useful_part.toLowerCase()) || 
                                                         selectedPlantDetails.most_useful_part.toLowerCase().includes(item.part.toLowerCase());
                                    return (
                                      <div 
                                        key={id} 
                                        className={`p-3.5 rounded-2xl border transition-all ${
                                          isMostPotent 
                                            ? 'bg-[#F2F7ED] border-[#7D9D64]/30 shadow-sm ring-1 ring-[#7D9D64]/15' 
                                            : 'bg-[#FDFDFB] border-[#E8E8E1]'
                                        }`}
                                      >
                                        <div className="flex items-center gap-1.5 justify-between mb-1.5">
                                          <span className="text-xs font-semibold text-[#2D3321] font-sans uppercase tracking-wider flex items-center gap-1">
                                            {isMostPotent ? '🌟' : '🔸'} {item.part}
                                          </span>
                                          {isMostPotent && (
                                            <span className="text-[8px] bg-[#7D9D64] text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                              Most Useful
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[11px] text-[#5C634F] leading-relaxed">
                                          {item.use}
                                        </p>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Uses & Benefits Grid */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                <div className="bg-[#FAFAF7] border border-[#E8E8E1] rounded-3xl p-5">
                                  <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider mb-3">🌿 Common Traditional Formulations</span>
                                  <ul className="space-y-2.5">
                                    {selectedPlantDetails.uses.map((use, i) => (
                                      <li key={i} className="text-xs text-[#5C634F] flex gap-2 items-start leading-tight">
                                        <span className="text-[#7D9D64] font-bold shrink-0">•</span>
                                        <span>{use}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="bg-[#FAFAF7] border border-[#E8E8E1] rounded-3xl p-5">
                                  <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider mb-3">🧬 Proven Therapeutic Actions</span>
                                  <ul className="space-y-2.5">
                                    {selectedPlantDetails.benefits.map((ben, i) => (
                                      <li key={i} className="text-xs text-[#5C634F] flex gap-2 items-start leading-tight">
                                        <span className="text-[#7D9D64] font-bold shrink-0">•</span>
                                        <span>{ben}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Home Apothecary Preparation Guide */}
                              {selectedPlantDetails.preparation_guide && (
                                <div className="bg-[#FAF7F2] border border-[#EBE5D8] rounded-3xl p-6 text-left shadow-sm space-y-4">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EBE5D8] pb-3">
                                    <div className="flex items-center gap-2">
                                      <span className="text-xl">🧪</span>
                                      <div>
                                        <span className="block text-[10px] font-sans text-[#7D9D64] font-bold uppercase tracking-wider">Apothecary Recipe & Preparation</span>
                                        <h4 className="font-serif text-sm font-semibold text-[#2D3321]">{selectedPlantDetails.preparation_guide.title}</h4>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Mini voice assistant control bar */}
                                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/70 border border-[#EBE5D8] rounded-2xl p-3 shadow-xs">
                                    <div className="flex items-center gap-2">
                                      {isSpeaking && activeSpeechPlant === selectedPlantDetails.common_name ? (
                                        <div className="flex items-end gap-[3px] h-4 px-1 shrink-0">
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full animate-voice-1"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full animate-voice-2"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full animate-voice-3"></span>
                                          <span className="w-[3px] bg-[#7D9D64] rounded-full animate-voice-4"></span>
                                        </div>
                                      ) : (
                                        <Headphones size={15} className="text-[#8C8471] shrink-0" />
                                      )}
                                      <div>
                                        <span className="block text-[9px] font-sans text-[#8C8471] font-bold uppercase tracking-wider">Apothecary Reader</span>
                                        <span className="text-[11px] text-[#5C634F] font-medium">
                                          {isSpeaking && activeSpeechPlant === selectedPlantDetails.common_name ? (
                                            isSpeakingPaused ? "Reading Paused" : "Speaking Guide..."
                                          ) : (
                                            "Listen to active guide"
                                          )}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                                      {/* Voice character selection pills */}
                                      <div className="flex bg-[#F4F4ED] rounded-lg p-0.5 text-[9px] font-medium border border-[#E8E8E1]">
                                        {(['calm', 'nurturing', 'professional'] as const).map((v) => (
                                          <button
                                            key={v}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setVoiceVoice(v);
                                            }}
                                            className={`px-2 py-1 rounded-md transition-all ${
                                              voiceVoice === v 
                                                ? 'bg-[#7D9D64] text-white font-bold shadow-2xs' 
                                                : 'text-[#8C8471] hover:text-[#2D3321]'
                                            }`}
                                          >
                                            {v === 'calm' ? '🌿 Calm' : v === 'nurturing' ? '🍯 Warm' : '🎓 Clear'}
                                          </button>
                                        ))}
                                      </div>

                                      {/* Control actions */}
                                      <div className="flex items-center gap-1">
                                        {isSpeaking && activeSpeechPlant === selectedPlantDetails.common_name ? (
                                          <>
                                            {isSpeakingPaused ? (
                                              <button
                                                onClick={(e) => { e.stopPropagation(); resumeSpeaking(); }}
                                                className="p-1.5 rounded-full bg-[#7D9D64] text-white hover:bg-[#6C8D54] transition shadow-xs"
                                                title="Resume Audio"
                                              >
                                                <Play size={11} className="fill-current" />
                                              </button>
                                            ) : (
                                              <button
                                                onClick={(e) => { e.stopPropagation(); pauseSpeaking(); }}
                                                className="p-1.5 rounded-full bg-[#EBE5D8] text-[#2D3321] hover:bg-[#E2D9C8] transition shadow-xs"
                                                title="Pause Audio"
                                              >
                                                <Pause size={11} className="fill-current" />
                                              </button>
                                            )}
                                            <button
                                              onClick={(e) => { e.stopPropagation(); stopSpeaking(); }}
                                              className="p-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition border border-red-100"
                                              title="Stop Audio"
                                            >
                                              <Square size={9} className="fill-current" />
                                            </button>
                                          </>
                                        ) : (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              playSpeechSequence(selectedPlantDetails.common_name, selectedPlantDetails.preparation_guide!.title, selectedPlantDetails.preparation_guide!.instructions, selectedPlantDetails.preparation_guide!.dosage_and_caution, -1);
                                            }}
                                            className="flex items-center gap-1 pl-3 pr-4 py-1.5 rounded-full bg-[#7D9D64] text-white text-xs font-semibold hover:bg-[#6C8D54] transition shadow-xs"
                                          >
                                            <Volume2 size={12} className="animate-pulse" />
                                            <span>Listen</span>
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-3">
                                    <span className="block text-[10px] font-sans text-[#8C8471] font-semibold uppercase tracking-wider">Step-by-Step Instructions (Click step to read starts from there):</span>
                                    <ol className="space-y-2.5">
                                      {selectedPlantDetails.preparation_guide.instructions.map((step, idx) => {
                                        const isCurrentlySpoken = isSpeaking && activeSpeechPlant === selectedPlantDetails.common_name && activeSpeechStep === idx;
                                        return (
                                          <li 
                                            key={idx} 
                                            onClick={() => playSpeechSequence(selectedPlantDetails.common_name, selectedPlantDetails.preparation_guide!.title, selectedPlantDetails.preparation_guide!.instructions, selectedPlantDetails.preparation_guide!.dosage_and_caution, idx)}
                                            className={`text-xs text-[#5C634F] flex gap-3 items-start leading-relaxed p-2.5 rounded-2xl border transition-all cursor-pointer ${
                                              isCurrentlySpoken 
                                                ? 'bg-[#EAF2E4] border-[#7D9D64] text-[#2D3321] font-medium shadow-2xs translate-x-1' 
                                                : 'bg-transparent border-transparent hover:bg-white/40 hover:border-[#EBE5D8]'
                                            }`}
                                          >
                                            <span className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold shrink-0 mt-0.5 transition-colors ${
                                              isCurrentlySpoken 
                                                ? 'bg-[#7D9D64] text-white animate-pulse' 
                                                : 'bg-[#7D9D64]/10 text-[#7D9D64]'
                                            }`}>
                                              {idx + 1}
                                            </span>
                                            <span className="flex-1">{step}</span>
                                            {isCurrentlySpoken && (
                                              <Volume2 size={12} className="text-[#7D9D64] shrink-0 mt-1 animate-bounce" />
                                            )}
                                          </li>
                                        );
                                      })}
                                    </ol>
                                  </div>

                                  {(() => {
                                    const isCautionSpoken = isSpeaking && activeSpeechPlant === selectedPlantDetails.common_name && activeSpeechStep === selectedPlantDetails.preparation_guide.instructions.length;
                                    return (
                                      <div 
                                        onClick={() => playSpeechSequence(selectedPlantDetails.common_name, selectedPlantDetails.preparation_guide!.title, selectedPlantDetails.preparation_guide!.instructions, selectedPlantDetails.preparation_guide!.dosage_and_caution, selectedPlantDetails.preparation_guide!.instructions.length)}
                                        className={`border rounded-2xl p-4 space-y-1 transition-all cursor-pointer ${
                                          isCautionSpoken 
                                            ? 'bg-amber-50 border-amber-300 shadow-2xs translate-x-1' 
                                            : 'bg-white/60 border-[#EBE5D8]/60 hover:bg-white/90 hover:border-amber-100'
                                        }`}
                                      >
                                        <div className="flex justify-between items-center">
                                          <span className="block text-[10px] font-sans text-red-700 font-bold uppercase tracking-wider">⚠️ Intake Dosage & Safe Usage</span>
                                          {isCautionSpoken && <Volume2 size={12} className="text-amber-600 animate-pulse" />}
                                        </div>
                                        <p className="text-xs text-[#5C634F] leading-relaxed">
                                          {selectedPlantDetails.preparation_guide.dosage_and_caution}
                                        </p>
                                      </div>
                                    );
                                  })()}
                                </div>
                              )}

                              {/* Climate & Cultivation requirements */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E8E8E1]">
                                <div>
                                  <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Climate Requirements</span>
                                  <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed">
                                    {selectedPlantDetails.climate}
                                  </p>
                                </div>
                                <div>
                                  <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Cultivation Care</span>
                                  <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed">
                                    {selectedPlantDetails.cultivation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* TAB 2: GROWTH STAGES */}
                          {atlasSubTab === 'stages' && (
                            <div className="space-y-5 animate-fade-in">
                              <div>
                                <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Life-Cycle Developmental Phases</span>
                                <p className="text-xs text-[#5C634F] mt-1 leading-relaxed">
                                  Biological plants undergo major morphological variations and cellular stages, directly affecting their medical essential oil and secondary metabolite yields. Follow the cycle timeline below for <strong className="text-[#2D3321]">{selectedPlantDetails.common_name}</strong>.
                                </p>
                              </div>

                              <div className="relative pl-6 border-l-2 border-[#E8E8E1] space-y-6 ml-2 my-4">
                                {selectedPlantDetails.growth_stages_info.map((info, idx) => {
                                  return (
                                    <div key={idx} className="relative group">
                                      {/* Timeline Bullet node */}
                                      <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-[#7D9D64] bg-white flex items-center justify-center text-[9px] font-bold text-[#2D3321] group-hover:scale-105 transition-transform shadow-sm">
                                        {idx + 1}
                                      </div>

                                      <div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <h5 className="text-xs font-bold text-[#2D3321] font-sans uppercase tracking-wider">
                                            {info.stage}
                                          </h5>
                                          <span className="text-[9px] uppercase tracking-wider bg-[#F4F4ED] text-[#7D9D64] border border-[#E8E8E1] rounded-full py-0.5 px-2.5 font-semibold leading-none">
                                            🕒 {info.duration}
                                          </span>
                                        </div>
                                        <p className="text-xs text-[#5C634F] mt-1.5 leading-relaxed text-justify">
                                          {info.description}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Interactive sandbox tips */}
                              <div className="p-4 bg-[#F2F7ED] border border-[#7D9D64]/20 rounded-2xl flex gap-3 shadow-inner">
                                <div className="text-xl">🪴</div>
                                <p className="text-[11px] text-[#5C634F] leading-normal">
                                  <strong>Gardening Sandbox Sync:</strong> Each of these development stages are simulated in real-time inside your <strong>My Garden</strong> dashboard portal. Open the sanctuary tab, sow custom container seeds, and trigger water feeds to help sprouts grow into mature blossoming herbs!
                                </p>
                              </div>
                            </div>
                          )}

                          {/* TAB 3: VARIATIONS & CULTIVARS */}
                          {atlasSubTab === 'variations' && (
                            <div className="space-y-5 animate-fade-in">
                              <div>
                                <span className="block text-[10px] font-sans text-[#A1A194] font-semibold uppercase tracking-wider">Cultivars & Regional Varieties</span>
                                <p className="text-xs text-[#5C634F] mt-1 leading-relaxed">
                                  Diverse climates and soil types have fostered unique varieties of <strong className="text-[#2D3321]">{selectedPlantDetails.common_name}</strong> across regions, differing in leaf shape, scent profiles, and active chemical concentrations.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 gap-3.5">
                                {selectedPlantDetails.variations.map((variant, idx) => {
                                  // Parse name and details
                                  const parts = variant.split('(');
                                  const title = parts[0].trim();
                                  const desc = parts[1] ? parts[1].replace(')', '') : '';

                                  return (
                                    <div key={idx} className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E8E8E1] hover:border-[#7D9D64]/45 transition-all shadow-sm flex items-start gap-4">
                                      <div className="w-8 h-8 rounded-full bg-white border border-[#E8E8E1] flex items-center justify-center shrink-0 shadow-inner text-xs">
                                        🍃
                                      </div>
                                      <div>
                                        <h5 className="text-xs font-bold text-[#2D3321] font-sans uppercase tracking-[0.05em]">
                                          {title}
                                        </h5>
                                        {desc && (
                                          <p className="text-xs text-[#5C634F] mt-1 leading-relaxed text-justify">
                                            {desc}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <div className="p-4 bg-[#F4F4ED] rounded-2xl border border-[#E8E8E1] text-[10px] text-[#5C634F] space-y-2.5">
                                <div>
                                  <span className="font-semibold text-[#2D3321]">Primary Botanical Family Classification:</span> {selectedPlantDetails.family}
                                </div>
                                <div>
                                  <span className="font-semibold text-[#2D3321]">Image Reference Search Terms:</span> "{selectedPlantDetails.image_keywords}"
                                </div>
                              </div>
                            </div>
                          )}

                        </div>

                      </div>
                    ) : (
                      <div className="w-full h-full border border-[#E8E8E1] rounded-3xl flex items-center justify-center text-center p-12 bg-[#FDFDFB]">
                        <div>
                          <span className="text-5xl text-[#7D9D64]">🔬</span>
                          <h4 className="font-serif text-[#2D3321] text-lg mt-4">No Plant Selected</h4>
                          <p className="text-xs text-[#5C634F] mt-2 max-w-sm mx-auto">Please select an available plant record on the left shelf to inspect its 3D anatomy.</p>
                        </div>
                      </div>
                    )}
                  </div>                </div>

                </div>

              </div>
            )}

            {/* TAB B: GUIDED TOURS */}
            {activeTab === 'tours' && <GuidedTour />}

            {/* TAB C: MY GARDEN */}
            {activeTab === 'garden' && session && (
              <MyGarden session={session} updateSession={(upd) => saveSession(upd)} />
            )}



            {/* TAB E: FORMAL ENGINEERING ACADEMIC REPORT */}
            {activeTab === 'report' && (
              <div className="w-full max-w-4xl mx-auto px-4 md:px-12 py-8 animate-fade-in" id="project-report-display">
                <div className="bg-[#FDFDFB] rounded-3xl border border-[#E8E8E1] p-8 shadow-sm">
                  
                  {/* Title Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#E8E8E1] pb-5 mb-6">
                    <div>
                      <h2 className="text-2xl font-serif text-[#2D3321] tracking-tight">
                        Virtual Herbal Garden - Project Report
                      </h2>
                      <span className="text-xs uppercase tracking-wider text-[#A1A194] block mt-1">
                        Academic Submission Descriptor sheet
                      </span>
                    </div>

                    <button
                      id="copy-report-btn"
                      onClick={copyReportText}
                      className="cursor-pointer bg-[#2D3321] border border-[#2D3321] hover:opacity-90 text-white rounded-full py-2.5 px-6 text-xs uppercase tracking-widest font-semibold flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      {copiedSuccess ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-[#7D9D64]" /> Compiled & Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" /> Copy To Clipboard
                        </>
                      )}
                    </button>
                  </div>

                  {/* Body sheets */}
                  <div className="space-y-6 text-[#5C634F] text-xs md:text-sm leading-relaxed text-justify">
                    
                    <div>
                      <h3 className="font-serif text-[#2D3321] text-base border-b border-[#E8E8E1] pb-2 mb-2">Project Title</h3>
                      <p className="font-sans bg-[#F4F4ED] p-4 rounded-xl text-[#2D3321] border border-[#E8E8E1] font-bold">Virtual Herbal Garden</p>
                    </div>

                    <div>
                      <h3 className="font-serif text-[#2D3321] text-base border-b border-[#E8E8E1] pb-2 mb-2">Project Description</h3>
                      <p className="text-[#5C634F] bg-[#F8F9F4] rounded-3xl p-6 border border-[#E8E8E1] text-xs md:text-sm">
                        The <strong>Virtual Herbal Garden</strong> is a web-based educational platform designed to promote awareness of medicinal plants through interactive digital experiences. The system allows users to explore medicinal plants in a virtual environment using 3D visualization technologies. Users can access detailed information including botanical names, medicinal uses, health benefits, cultivation methods, and climate requirements.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-serif text-[#2D3321] text-base border-b border-[#E8E8E1] pb-2 mb-2">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border border-[#E8E8E1] rounded-2xl p-5 bg-[#FDFDFB]">
                          <strong className="block text-[#2D3321] text-xs font-bold uppercase tracking-wider mb-1.5">🧩 Interactive 3D Exploration</strong>
                          <p className="text-[11px] text-[#5C634F] leading-normal">
                            Features a dedicated WebGL Three.js render pipeline designed with customized Orbit slider matrices allowing touch-friendly drag-to-rotate 360° views and zoom.
                          </p>
                        </div>
                        <div className="border border-[#E8E8E1] rounded-2xl p-5 bg-[#FDFDFB]">
                          <strong className="block text-[#2D3321] text-xs font-bold uppercase tracking-wider mb-1.5">🌾 Authentic Botanical Registry Atlas</strong>
                          <p className="text-[11px] text-[#5C634F] leading-normal">
                            A highly structured diagnostic catalog displaying botanical names, plant families, climate brackets, active images, and model-search guidelines.
                          </p>
                        </div>
                        <div className="border border-[#E8E8E1] rounded-2xl p-5 bg-[#FDFDFB]">
                          <strong className="block text-[#2D3321] text-xs font-bold uppercase tracking-wider mb-1.5">🚶 Guided tours with doctor voice narration</strong>
                          <p className="text-[11px] text-[#5C634F] leading-normal">
                            Allows users to step into themed tours (Immunology, Tranquility & Stress limits) governed by an automated progressive narrator guiding stop-by-stop stops.
                          </p>
                        </div>
                        <div className="border border-[#E8E8E1] rounded-2xl p-5 bg-[#FDFDFB]">
                          <strong className="block text-[#2D3321] text-xs font-bold uppercase tracking-wider mb-1.5">🪴 Gamified Personal Cultivator Care</strong>
                          <p className="text-[11px] text-[#5C634F] leading-normal">
                            Enables registered users to cultivate seeds, water them through 6 incremental stages, write notes, and unlock master decorator certificates upon fully micro-growing.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif text-[#2D3321] text-base border-b border-[#E8E8E1] pb-2 mb-2">Technology Stack</h3>
                      <table className="w-full text-xs border border-[#E8E8E1] rounded-2xl overflow-hidden text-[#5C634F]">
                        <thead>
                          <tr className="bg-[#F4F4ED] text-[#2D3321] border-b border-[#E8E8E1]">
                            <th className="py-2.5 px-4 text-left font-semibold uppercase tracking-wider text-[10px]">Layer</th>
                            <th className="py-2.5 px-4 text-left font-semibold uppercase tracking-wider text-[10px]">Technologies Employed</th>
                          </tr>
                        </thead>
                        <tbody className="divide-[#E8E8E1] divide-y bg-[#FDFDFB]">
                          <tr>
                            <td className="py-3 px-4 font-semibold text-[#2D3321]">Frontend System</td>
                            <td className="py-3 px-4">React 19, TypeScript Module compilation, Tailwind CSS v4, Motion Transitions</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-semibold text-[#2D3321]">3D Visualizer Core</td>
                            <td className="py-3 px-4">WebGL, Three.js Rendering Context and custom cylinder-mesh growers</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-semibold text-[#2D3321]">Backend Gateway</td>
                            <td className="py-3 px-4">Node.js, Express Router Engine, TSX executor</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-semibold text-[#2D3321]">Database Storage</td>
                            <td className="py-3 px-4">LocalState persistent cache memory on user credentials</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div>
                      <h3 className="font-serif text-[#2D3321] text-base border-b border-[#E8E8E1] pb-2 mb-2">Future Enhancements</h3>
                      <ul className="space-y-1.5 text-xs text-[#5C634F] list-inside list-disc">
                        <li>Ultra HD photorealistic CAD 3D plant structures</li>
                        <li>Sensory Audio Voice Synthesis integration</li>
                        <li>Augmented Reality (AR) viewing with mobile cameras</li>
                        <li>Multilingual translations for rural farmers</li>
                      </ul>
                    </div>

                  </div>

                </div>
              </div>
            )}

          </div>
        )}

      </main>

      {/* 3. IMMERSIVE FULLSCREEN MULTI-MEDIA EXPLORER MODAL */}
      {isFullscreenMedia && selectedPlantDetails && (
        <div id="immersive-fullscreen-overlay" className="fixed inset-0 z-50 bg-[#1A1F13]/98 backdrop-blur-xl flex flex-col text-[#F4F4ED] animate-fade-in divide-y divide-[#2D3321]">
          {/* Header Bar */}
          <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#7D9D64] text-[9.5px] uppercase tracking-[0.2em] font-bold">
                <Sparkles className="w-3.5 h-3.5" /> High-Fidelity Living Specimen Cinema
              </div>
              <h3 className="text-2xl font-serif text-white tracking-tight mt-1">
                {selectedPlantDetails.common_name} <span className="text-xs italic text-gray-400 font-sans font-light">({selectedPlantDetails.botanical_name})</span>
              </h3>
            </div>

            {/* Selector Segment Tabs */}
            <div className="flex bg-[#2D3321] p-1.5 rounded-full border border-white/10 gap-1 text-xs text-white">
              <button
                onClick={() => setFullscreenType('both')}
                className={`py-1.5 px-4 rounded-full transition-all tracking-wider uppercase text-[10px] font-semibold cursor-pointer ${fullscreenType === 'both' ? 'bg-[#7D9D64] text-white shadow' : 'opacity-60 hover:opacity-100'}`}
              >
                ♊ Side-by-Side
              </button>
              <button
                onClick={() => setFullscreenType('3d')}
                className={`py-1.5 px-4 rounded-full transition-all tracking-wider uppercase text-[10px] font-semibold cursor-pointer ${fullscreenType === '3d' ? 'bg-[#7D9D64] text-white shadow' : 'opacity-60 hover:opacity-100'}`}
              >
                🌿 Interactive 3D Model
              </button>
              <button
                onClick={() => setFullscreenType('photo')}
                className={`py-1.5 px-4 rounded-full transition-all tracking-wider uppercase text-[10px] font-semibold cursor-pointer ${fullscreenType === 'photo' ? 'bg-[#7D9D64] text-white shadow' : 'opacity-60 hover:opacity-100'}`}
              >
                📸 Camera Photograph
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsFullscreenMedia(false)}
              className="cursor-pointer bg-white/10 hover:bg-white/20 text-white rounded-full p-2.5 transition-colors self-end md:self-auto flex items-center justify-center"
              title="Exit Immersive Fullscreen Mode"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Core Viewer Body */}
          <div className="flex-grow p-4 md:p-8 flex items-center justify-center overflow-hidden">
            {fullscreenType === 'both' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full h-full max-w-7xl">
                {/* 3D Core View */}
                <div className="relative h-full min-h-[300px] rounded-3xl overflow-hidden border border-white/10 bg-black/40 flex flex-col">
                  <ThreePlantCanvas
                    plant={selectedPlantDetails}
                    growthStage={dbGrowthStage}
                  />
                </div>
                {/* Real-life Photo View */}
                <div className="relative h-full min-h-[300px] rounded-3xl overflow-hidden border border-white/10 bg-black/40 flex flex-col justify-center items-center group/fullphoto">
                  <img
                    src={REAL_PLANT_PHOTOS[selectedPlantDetails.common_name]}
                    alt={`Real-life camera photograph of ${selectedPlantDetails.common_name} medicinal plant`}
                    className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-out group-hover/fullphoto:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#7D9D64] text-white text-[9px] uppercase tracking-wider font-bold py-1.5 px-3 rounded-full shadow-md z-10">
                    📸 Real Botanical Photograph
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-6 right-6 text-white text-left z-10">
                    <h4 className="text-sm font-serif font-semibold tracking-tight text-white">
                      {selectedPlantDetails.common_name} Natural Leaf Structure
                    </h4>
                    <p className="text-[10.5px] text-gray-300 font-sans mt-0.5 leading-relaxed">
                      High definition photographic capture demonstrating botanical morphology, color spectrum, and biological variations.
                    </p>
                    {REAL_PLANT_SOURCES[selectedPlantDetails.common_name] && (
                      <a
                        href={REAL_PLANT_SOURCES[selectedPlantDetails.common_name]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 text-[9.5px] font-sans font-medium text-[#cbeab5] hover:text-white transition-colors underline decoration-dotted bg-black/40 py-1 px-2.5 rounded-md hover:bg-black/60 pointer-events-auto"
                      >
                        🌐 View Heritage Source Page
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {fullscreenType === '3d' && (
              <div className="w-full h-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 bg-black/40 relative flex flex-col">
                <ThreePlantCanvas
                  plant={selectedPlantDetails}
                  growthStage={dbGrowthStage}
                />
              </div>
            )}

            {fullscreenType === 'photo' && (
              <div className="w-full h-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 bg-black/40 relative flex items-center justify-center group/fullphoto">
                <img
                  src={REAL_PLANT_PHOTOS[selectedPlantDetails.common_name]}
                  alt={`Real-life camera photograph of ${selectedPlantDetails.common_name} medicinal plant`}
                  className="w-full h-full object-contain max-h-[80vh] rounded-3xl transition-transform duration-500 ease-out group-hover/fullphoto:scale-[1.01]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#7D9D64] text-white text-[9px] uppercase tracking-wider font-bold py-1.5 px-3 rounded-full shadow-md z-10">
                  📸 Real Botanical Photograph
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 text-center z-10">
                  <h4 className="text-base font-serif font-semibold tracking-tight text-white mb-1">
                    {selectedPlantDetails.common_name} Real Specimen Capture
                  </h4>
                  <p className="text-xs text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed mb-2">
                    Camera reference material providing verified leaf contours, venation networks, and texture patterns matching classical pharmacognosy indexes.
                  </p>
                  {REAL_PLANT_SOURCES[selectedPlantDetails.common_name] && (
                    <a
                      href={REAL_PLANT_SOURCES[selectedPlantDetails.common_name]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-sans font-medium text-[#cbeab5] hover:text-white transition-colors underline decoration-dotted bg-black/45 py-1 px-3 rounded-full hover:bg-black/70 pointer-events-auto"
                    >
                      🌐 View Original Heritage Website Source
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Botanical footer guidance info */}
          <div className="p-4 text-center text-[10px] uppercase tracking-widest text-[#7D9D64] bg-black/45 font-semibold">
            <span>Viewing specimen • <strong>{selectedPlantDetails.common_name} ({selectedPlantDetails.botanical_name})</strong> • high-definition exploration</span>
          </div>
        </div>
      )}

      {/* Footer credits bar */}
      <footer id="app-footer" className="bg-[#FDFDFB] border-t border-[#E8E8E1] py-6 text-center text-[#A1A194] text-[10px] uppercase tracking-wider font-sans mt-auto">
        <div>© 2026 Virtual Herbal Garden Project • Academic Interactive Lab</div>
      </footer>

    </div>
  );
}
