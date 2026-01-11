
import { TaxCardData, TaxYear, PropertySlab, SalarySlab } from '../types';

const GENERIC_NON_SALARIED: SalarySlab[] = [
  { min: 0, max: 600000, fixed: 0, rate: 0 },
  { min: 600000, max: 1200000, fixed: 0, rate: 0.15 },
  { min: 1200000, max: 2200000, fixed: 90000, rate: 0.20 },
  { min: 2200000, max: 3200000, fixed: 290000, rate: 0.25 },
  { min: 3200000, max: 4100000, fixed: 540000, rate: 0.30 },
  { min: 4100000, max: null, fixed: 810000, rate: 0.35 },
];

const RENT_SLABS: SalarySlab[] = [
  { min: 0, max: 300000, fixed: 0, rate: 0 },
  { min: 300000, max: 600000, fixed: 0, rate: 0.05 },
  { min: 600000, max: 2000000, fixed: 15000, rate: 0.10 },
  { min: 2000000, max: null, fixed: 155000, rate: 0.25 },
];

const AGRI_SLABS: SalarySlab[] = [
  { min: 0, max: 400000, fixed: 0, rate: 0 },
  { min: 400000, max: 800000, fixed: 0, rate: 0.05 },
  { min: 800000, max: 1200000, fixed: 20000, rate: 0.10 },
  { min: 1200000, max: null, fixed: 60000, rate: 0.15 },
];

export const HISTORICAL_TAX_DATA: Record<TaxYear, TaxCardData> = {
  '2025-26': {
    year: '2025-26',
    policyNotes: [
      "Introduction of 9% Surcharge on income exceeding Rs. 10 Million.",
      "Strict distinction between ATL (Filer), Late Filer, and Non-ATL (Non-Filer).",
      "Revised Non-Salaried slabs for Business Income.",
      "Agriculture income tax unified with provincial standards."
    ],
    salarySlabs: [
      { min: 0, max: 600000, fixed: 0, rate: 0 },
      { min: 600000, max: 1200000, fixed: 0, rate: 0.01 },
      { min: 1200000, max: 2200000, fixed: 6000, rate: 0.11 },
      { min: 2200000, max: 3200000, fixed: 116000, rate: 0.23 },
      { min: 3200000, max: 4100000, fixed: 346000, rate: 0.30 },
      { min: 4100000, max: null, fixed: 616000, rate: 0.35 },
    ],
    nonSalariedSlabs: GENERIC_NON_SALARIED,
    rentSlabs: RENT_SLABS,
    agriSlabs: AGRI_SLABS,
    propertyRates: {
      seller: {
        filer: [
          { min: 0, max: 50000000, rate: 0.045 },
          { min: 50000000, max: 100000000, rate: 0.05 },
          { min: 100000000, max: null, rate: 0.055 }
        ],
        lateFiler: [
          { min: 0, max: 50000000, rate: 0.075 },
          { min: 50000000, max: 100000000, rate: 0.085 },
          { min: 100000000, max: null, rate: 0.095 }
        ],
        nonFiler: [{ min: 0, max: null, rate: 0.115 }]
      },
      buyer: {
        filer: [
          { min: 0, max: 50000000, rate: 0.015 },
          { min: 50000000, max: 100000000, rate: 0.02 },
          { min: 100000000, max: null, rate: 0.025 }
        ],
        lateFiler: [
          { min: 0, max: 50000000, rate: 0.045 },
          { min: 50000000, max: 100000000, rate: 0.055 },
          { min: 100000000, max: null, rate: 0.065 }
        ],
        nonFiler: [
          { min: 0, max: 50000000, rate: 0.105 },
          { min: 50000000, max: 100000000, rate: 0.145 },
          { min: 100000000, max: null, rate: 0.185 }
        ]
      }
    }
  },
  '2024-25': {
    year: '2024-25',
    salarySlabs: [
      { min: 0, max: 600000, fixed: 0, rate: 0 },
      { min: 600000, max: 1200000, fixed: 0, rate: 0.025 },
      { min: 1200000, max: 2400000, fixed: 15000, rate: 0.125 },
      { min: 2400000, max: 3600000, fixed: 165000, rate: 0.225 },
      { min: 3600000, max: 6000000, fixed: 435000, rate: 0.275 },
      { min: 6000000, max: null, fixed: 1095000, rate: 0.35 },
    ],
    nonSalariedSlabs: GENERIC_NON_SALARIED,
    rentSlabs: RENT_SLABS,
    agriSlabs: AGRI_SLABS,
    propertyRates: {
      seller: {
        filer: [{ min: 0, max: null, rate: 0.03 }],
        lateFiler: [{ min: 0, max: null, rate: 0.05 }],
        nonFiler: [{ min: 0, max: null, rate: 0.06 }]
      },
      buyer: {
        filer: [{ min: 0, max: null, rate: 0.03 }],
        lateFiler: [{ min: 0, max: null, rate: 0.05 }],
        nonFiler: [{ min: 0, max: null, rate: 0.10 }]
      }
    }
  },
  '2023-24': {
    year: '2023-24',
    salarySlabs: [
      { min: 0, max: 600000, fixed: 0, rate: 0 },
      { min: 600000, max: 1200000, fixed: 0, rate: 0.025 },
      { min: 1200000, max: 2400000, fixed: 15000, rate: 0.125 },
      { min: 2400000, max: 3600000, fixed: 165000, rate: 0.225 },
      { min: 3600000, max: 6000000, fixed: 435000, rate: 0.275 },
      { min: 6000000, max: null, fixed: 1095000, rate: 0.35 },
    ],
    nonSalariedSlabs: GENERIC_NON_SALARIED,
    rentSlabs: RENT_SLABS,
    agriSlabs: AGRI_SLABS,
    propertyRates: {
      seller: {
        filer: [{ min: 0, max: null, rate: 0.02 }],
        lateFiler: [{ min: 0, max: null, rate: 0.02 }],
        nonFiler: [{ min: 0, max: null, rate: 0.07 }]
      },
      buyer: {
        filer: [{ min: 0, max: null, rate: 0.02 }],
        lateFiler: [{ min: 0, max: null, rate: 0.02 }],
        nonFiler: [{ min: 0, max: null, rate: 0.07 }]
      }
    }
  }
};