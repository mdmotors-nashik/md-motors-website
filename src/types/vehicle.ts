export interface VehicleImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  isDemoSample: boolean;
  featured: boolean;
  brand: string;
  model: string;
  variant: string;
  title: string;
  bodyType: 'Hatchback' | 'Sedan' | 'SUV' | 'MPV' | 'Luxury Sedan' | string;
  year: number;
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'Electric' | 'Hybrid' | string;
  transmission: 'Manual' | 'Automatic' | string;
  kilometres: number;
  ownership: string;
  priceINR: number;
  priceDisplay: string;
  availabilityStatus: string;
  feedAvailability: 'in_stock' | 'out_of_stock' | 'preorder';
  condition: 'used' | 'new' | 'refurbished';
  color: string;
  registration: string;
  insurance: string;
  description: string;
  highlights: string[];
  images: VehicleImage[];
  csvItemId?: string;
  csvTitle?: string;
  csvDescription?: string;
  csvImageUrl?: string;
}

export interface InventoryData {
  schemaVersion: string;
  disclaimer: string;
  vehicles: Vehicle[];
}

export interface BusinessHoursEntry {
  day: string;
  hours: string;
}

export interface BusinessConfig {
  businessName: string;
  fullTitle: string;
  tagline: string;
  logoSubline: string;
  category: string;
  experienceYears: string;
  description: string;
  address: {
    line1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    formatted: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    googleMapsQuery: string;
    googleMapsEmbedQuery: string;
  };
  businessHours: {
    editableNotice: string;
    isConfirmed: boolean;
    schedule: BusinessHoursEntry[];
  };
  logos: {
    lightBg: string;
    darkBg: string;
  };
  siteUrl: string;
}

export interface ProductFeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  image_link: string;
  price: string;
  availability: string;
  brand: string;
  condition: string;
  vehicle_year: number;
  mileage: string;
  fuel_type: string;
  transmission: string;
  vehicle_model: string;
  is_demo_sample: boolean;
}
