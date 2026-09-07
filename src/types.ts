export interface MissionImage {
  url: string;
  caption: string;
  tag: string;
  description: string;
}

export interface WalkthroughStep {
  stepNumber: number;
  title: string;
  detail: string;
  warning?: string;
  tacticalTip?: string;
}

export interface Mission {
  id: string;
  title: string;
  giver: string;
  giverAvatar: string;
  act: 'Los Santos' | 'The Badlands' | 'San Fierro' | 'The Desert' | 'Las Venturas' | 'Return to Los Santos';
  location: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  reward: {
    cash?: number;
    respect?: string;
    weapons?: string[];
    unlocks?: string[];
  };
  summary: string;
  backgroundLore: string;
  keyObjectives: string[];
  recommendedWeapons: string[]; // Weapon IDs
  proTips: string[];
  failConditions: string[];
  images: [MissionImage, MissionImage, MissionImage, MissionImage, MissionImage, ...MissionImage[]]; // Minimum 5 guaranteed
  walkthroughSteps: WalkthroughStep[];
  dialogueQuote: {
    speaker: string;
    text: string;
  };
}

export type WeaponCategory = 
  | 'Handguns' 
  | 'Shotguns' 
  | 'Submachine Guns' 
  | 'Assault Rifles' 
  | 'Rifles' 
  | 'Heavy' 
  | 'Thrown' 
  | 'Melee' 
  | 'Special / Equipment';

export interface WeaponDismantlePart {
  name: string;
  category: 'Receiver' | 'Barrel' | 'Action' | 'Magazine' | 'Furniture' | 'Sights' | 'Accessory';
  description: string;
  material: string;
  tolerances?: string;
}

export interface WeaponBallistics {
  caliber: string;
  bulletWeightGrains?: number;
  muzzleVelocity: string;
  muzzleEnergyJoules: number;
  effectiveRange: string;
  cyclicRateRpm: string;
  operationAction: string;
  feedSystem: string;
  barrelLength: string;
  emptyWeightKg: string;
  loadedWeightKg: string;
  ammuNationPrice: number;
  ammoBoxCost: string;
}

export interface Weapon {
  id: string;
  name: string;
  slot: number;
  category: WeaponCategory;
  realLifeCounterpart: string;
  description: string;
  stats: {
    damage: number; // 0 - 100
    fireRate: number; // 0 - 100
    range: number; // 0 - 100
    accuracy: number; // 0 - 100
    clipSize: number;
  };
  ballistics?: WeaponBallistics;
  dismantleParts?: WeaponDismantlePart[];
  dualWieldable: boolean;
  hitmanSkillBenefit: string;
  recommendedMissions: string[];
  locations: string[];
  modelType: 'pistol' | 'deagle' | 'smg' | 'shotgun' | 'spas12' | 'ak47' | 'm4' | 'sniper' | 'rpg' | 'minigun' | 'katana' | 'flamethrower' | 'grenade' | 'knife' | 'jetpack';
}

export interface PagerMessage {
  id: string;
  sender: string;
  senderCallsign: string;
  timestamp: string;
  date: string;
  text: string;
  missionAssociation?: string;
  urgent: boolean;
}

export interface MapBlip {
  id: string;
  name: string;
  region: 'Los Santos' | 'The Badlands' | 'San Fierro' | 'The Desert' | 'Las Venturas';
  type: 'mission' | 'ammunation' | 'safehouse' | 'spray' | 'modshop' | 'landmark';
  coords: { x: number; y: number }; // Percentage on map (0 - 100)
  description: string;
  relatedMissionId?: string;
  turfOwner?: 'Grove Street Families' | 'Ballas' | 'Los Santos Vagos' | 'San Fierro Rifa' | 'Da Nang Boys' | 'Mountain Cloud Triad' | 'Sindacco Family';
}

export type AppSection = 'missions' | 'weapons' | 'radar' | 'scanner' | 'radio' | 'lore';

export interface RadioStation {
  id: string;
  name: string;
  genre: string;
  dj: string;
  notableTracks: string[];
  frequency: string;
  accentColor: string;
}
