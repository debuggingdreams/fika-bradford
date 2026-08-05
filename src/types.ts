export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'matcha' | 'bakes' | 'drinks';
  price: string;
  description: string;
  tags?: string[];
  popular?: boolean;
  image?: string;
  calories?: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  isToday?: boolean;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  url: string;
}

export interface CoffeeOrigin {
  id: string;
  region: string;
  country: string;
  farm: string;
  altitude: string;
  process: string;
  variety: string;
  roastLevel: string;
  notes: string[];
  description: string;
  coordinates: { x: number; y: number }; // Percentage for map placement
  imageUrl: string;
}

export interface BrewStep {
  time: string;
  action: string;
  detail: string;
}

export interface BrewMethod {
  id: string;
  name: string;
  ratio: string;
  grindSize: string;
  waterTemp: string;
  brewTime: string;
  description: string;
  steps: BrewStep[];
}

export interface JobVacancy {
  id: string;
  title: string;
  location: string;
  type: string; // Full-time / Part-time
  description: string;
  requirements: string[];
}

export interface StoreInfo {
  name: string;
  tagline: string;
  address: string;
  postcode: string;
  city: string;
  country: string;
  googleMapsUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  stampetUrl: string;
  hygieneRating: string;
  halalCertified: boolean;
}

