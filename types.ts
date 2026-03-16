
export enum VehicleStatus {
  SOURCING = 'Sourcing',
  TRANSFER_RETAIL_DLR_1 = 'Transfer to Retail DLR (Pre-Refurb)',
  TRANSFER_DLR_SVC = 'Transfer to DLR SVC',
  REFURB_INSPECTION = 'Refurbishment Inspection',
  REFURBISHMENT = 'Refurbishment',
  TRANSFER_RETAIL_DLR_2 = 'Transfer to Retail DLR (Post-Refurb)',
  PROCARE = 'ProCare',
  DISPLAY = 'Display',
  RETAIL_SALE = 'Retail Sale'
}

export interface ProcessStatus {
  id: string;
  label: string;
  order?: number; // Made optional for non-sequential workflows
  description?: string;
  color?: string;
  planTarget?: string;
}

export enum RefurbStep {
  BP = 'Body & Paint (BP)',
  PMS = 'Periodic Maintenance (PMS)',
  GJ = 'General Job (GJ)',
  CERT = 'Certification (Cert)',
  QC = 'Quality Control (QC)',
  BILLING = 'Billing'
}

export interface RefurbScopePlan {
  step: RefurbStep;
  planEndDate: string;
  actualEndDate?: string;
  bpType?: string;
  gjType?: string;
  certDetail?: string;
  qcDetail?: string;
  billingDetail?: string;
}

export interface Vehicle {
  id: string;
  vin: string;
  engineNumber: string;
  licensePlate: string;
  make: string;
  model: string;
  year: number;
  color: string;
  currentStatus: string; // Changed from VehicleStatus enum to string for dynamic master
  refurbStepsCompleted: RefurbStep[];
  history: HistoryLog[];
  qrCode: string;
  imageUrls: string[];
}

export interface HistoryLog {
  timestamp: string;
  status: string; // Changed from VehicleStatus | string to string
  user: string;
  note?: string;
  planDate?: string;
  refurbScopePlans?: RefurbScopePlan[];
  // Inspection specific fields
  inspectionLocation?: string;
  requestedScopes?: string[];
  retailType?: string;
  // ProCare specific fields
  proCareType?: string;
  proCarePlanDate?: string;
}

export interface Dealer {
  id: string;
  name: string;
  code: string;
  location: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  roleId: string;
  dealerId: string;
  status: 'Active' | 'Inactive';
}
