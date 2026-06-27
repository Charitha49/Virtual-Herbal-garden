export interface Plant {
  common_name: string;
  botanical_name: string;
  family: string;
  uses: string[];
  benefits: string[];
  cultivation: string;
  climate: string;
  description: string;
  image_keywords: string;
  model_keywords: string;
  variations: string[];
  useful_parts: { part: string; use: string }[];
  most_useful_part: string;
  growth_stages_info: { stage: string; description: string; duration: string }[];
  preparation_guide?: {
    title: string;
    instructions: string[];
    dosage_and_caution: string;
  };
}

export type GrowthStageType = 'Seed' | 'Sprout' | 'Seedling' | 'Vegetative' | 'Flowering' | 'Mature';

export interface UserPlant {
  id: string;
  plantCommonName: string;
  plantedAt: string;
  wateredAt: string;
  growthProgress: number; // 0 to 100
  growthStage: GrowthStageType;
  notes: string;
}

export interface UserSession {
  username: string;
  email: string;
  joinedAt: string;
  favoritePlants: string[]; // Common names
  myGarden: UserPlant[];
}

export interface TourStop {
  plantCommonName: string;
  title: string;
  audioNarration: string;
  educationalInfo: string;
}

export interface VirtualTour {
  id: string;
  title: string;
  description: string;
  category: 'Immunity' | 'Calm' | 'Skin' | 'Digestive';
  stops: TourStop[];
}
