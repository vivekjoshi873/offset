export interface CarbonCredit {
  unic_id: string;
  project_name: string;
  vintage: number;
  status: 'Active' | 'Retired';
}

export type StatusType = 'Active' | 'Retired';