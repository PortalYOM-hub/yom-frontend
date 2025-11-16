
export enum ProjectStatus {
  LEAD = 'Lead',
  PROPOSAL = 'Proposal Sent',
  VISIT_SCHEDULED = 'Technical Visit Scheduled',
  INSTALLING = 'Installation in Progress',
  CONCESSIONARY = 'Waiting for Concessionary',
  COMPLETED = 'Completed',
  CANCELED = 'Canceled',
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  address: string;
  status: ProjectStatus;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  role: 'Admin' | 'Commercial' | 'Technician' | 'Supervisor';
  email: string;
}

export interface TechnicalVisitData {
  clientName: string;
  address: string;
  technician: string;
  visitDate: string;
  inverterLocation: string;
  roofType: string;
  notes: string;
  photos: {
    roof: File | null;
    panel: File | null;
    facade: File | null;
  };
  checklist: {
    disjuntor: boolean;
    acessoTelhado: boolean;
    condicoesEstruturais: boolean;
  };
}
