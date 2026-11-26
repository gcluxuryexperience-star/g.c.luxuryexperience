export type PackageId = 'none' | 'entry' | 'full' | 'vip';

export type AddonId = 'mic' | 'led' | 'fog' | 'sub' | 'dj';

export type VenueType = 'indoor' | 'outdoor';

export type PresetKey = 'house' | 'speech' | 'full' | 'vip' | '';

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface PackageItem {
  id: PackageId;
  tierLabel: string;
  title: string;
  shortTitle: string;
  price: number;
  capacityLabel: string;
  wattage: number;
  maxGuests: number;
  bassScore: number;
  lightScore: number;
  setupMins: number;
  freeDelivery: boolean;
  popular?: boolean;
  image: string;
  highlights: string[];
  specs: TechnicalSpec[];
  includedGear: string[];
}

export interface AddonItem {
  id: AddonId;
  category: string;
  title: string;
  price: number;
  maxQty: number;
  wattage: number;
  bassScore: number;
  lightScore: number;
  setupMins: number;
  tag: string;
  description: string;
  image: string;
  specs: TechnicalSpec[];
  includedGear: string[];
}

export interface PresetScenario {
  id: Exclude<PresetKey, ''>;
  label: string;
  summary: string;
  packageId: PackageId;
  addons: Record<AddonId, number>;
  guests: number;
  venueType: VenueType;
}

export interface RentalState {
  packageId: PackageId;
  addons: Record<AddonId, number>;
  guests: number;
  venueType: VenueType;
  zone: string;
  eventAddress: string;
  customerPhone: string;
  eventDate: string;
  startTime: string;
  notes: string;
  activePreset: PresetKey;
}

export interface QuoteLineItem {
  label: string;
  amount: number;
}

export interface QuoteCalculation {
  pkg: PackageItem;
  items: QuoteLineItem[];
  hasItems: boolean;
  equipmentSubtotal: number;
  isFreeDelivery: boolean;
  deliveryFee: number;
  grandTotal: number;
  remainingForFree: number;
  totalWattage: number;
  maxGuests: number;
  bassScore: number;
  lightScore: number;
  setupMins: number;
}

export interface BookingRecord {
  referenceId: string;
  createdAt: string;
  status: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  zone: string;
  eventAddress: string;
  eventDate: string;
  startTime?: string;
  guests: number;
  venueType: VenueType;
  notes?: string;
  items: QuoteLineItem[];
  equipmentSubtotal: number;
  deliveryFee: number;
  grandTotal: number;
  totalWattage: number;
}

export interface SpecPreviewItem {
  title: string;
  subtitle: string;
  price: number;
  image: string;
  specs: TechnicalSpec[];
  includedGear: string[];
}
