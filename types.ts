
export enum MessageRole {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export type TaxYear = '2025-26' | '2024-25' | '2023-24';
export type TaxpayerStatus = 'filer' | 'lateFiler' | 'nonFiler';
export type IncomeSource = 'salary' | 'business' | 'rent' | 'agriculture' | 'other' | 'property_transfer';

export interface SalarySlab {
  min: number;
  max: number | null;
  fixed: number;
  rate: number;
}

export interface PropertySlab {
  min: number;
  max: number | null;
  rate: number;
}

export interface PropertyRatesByStatus {
  filer: PropertySlab[];
  lateFiler: PropertySlab[];
  nonFiler: PropertySlab[];
}

export interface PropertyRates {
  seller: PropertyRatesByStatus;
  buyer: PropertyRatesByStatus;
}

export interface TaxCardData {
  year: TaxYear;
  salarySlabs: SalarySlab[];
  nonSalariedSlabs: SalarySlab[]; // For Business & Other Sources
  rentSlabs: SalarySlab[]; // For Property Income
  agriSlabs: SalarySlab[]; // For Agriculture
  propertyRates: PropertyRates;
  policyNotes?: string[];
}