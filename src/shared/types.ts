export interface LatLng {
  lat: number;
  lng: number;
}

export interface Flight {
  id: string;
  callsign: string;
  registration?: string;
  aircraftType?: string;
  operator?: string;
  latitude: number;
  longitude: number;
  altitude?: number;
  speed?: number;
  heading?: number;
  squawk?: string;
  origin?: string;
  destination?: string;
  pathHistory?: LatLng[];
  score?: number;
  reasons?: string[];
  categories?: Category[];
}

export enum Category {
  Interesting = 'Interesting',
  Military = 'Military',
  Emergency = 'Emergency',
  Rare = 'Rare',
  Historic = 'Historic',
  WeirdRoute = 'WeirdRoute',
  Orbit = 'Orbit',
  VIP = 'VIP',
}

export interface ScoreResult {
  points: number;
  reason: string;
  category: Category;
}

export interface ScoredFlight extends Flight {
  score: number;
  reasons: string[];
  categories: Category[];
}

export interface Settings {
  minimumScore: number;
  refreshRate: number;
  enableMilitary: boolean;
  enableEmergencies: boolean;
  enableHistoric: boolean;
  enableRare: boolean;
  showMapMarkers: boolean;
  compactMode: boolean;
  sidebarWidth: number;
  sidebarCollapsed: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  minimumScore: 20,
  refreshRate: 5000,
  enableMilitary: true,
  enableEmergencies: true,
  enableHistoric: true,
  enableRare: true,
  showMapMarkers: true,
  compactMode: false,
  sidebarWidth: 400,
  sidebarCollapsed: false,
};
