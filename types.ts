
export enum BikeCategory {
  COMMUTER = 'Commuter Scooter',
  LIFESTYLE = 'Lifestyle Scooter',
  MAXI = 'Maxi Scooter'
}

export interface Motorcycle {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: BikeCategory;
  cc: number;
  engineType: string;
  fuelCapacity: string;
  transmission: string;
  image: string;
  description: string;
  features: string[];
  expresswayLegal: boolean;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
