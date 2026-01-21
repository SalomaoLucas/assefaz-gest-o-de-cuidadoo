
export type RiskLevel = 'Baixo' | 'Médio' | 'Alto' | 'Crítico';

export interface Exam {
  id: string;
  name: string;
  frequency: string;
  status: 'Pendente' | 'Realizado' | 'Atrasado' | 'Não Realizado';
  date?: string;
  notes?: string;
}

export interface Interaction {
  id: string;
  date: string;
  networkAction: string;
  managementAction: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  sex: 'Masculino' | 'Feminino' | 'Outro';
  race: string;
  municipality: string;
  neighborhood: string;
  cid: string;
  cidSecondary?: string;
  comorbidities: string[];
  disease: string;
  careLineId: string;
  risk: RiskLevel;
  phone: string;
  email: string;
  lastContact: string;
  location?: string;
  exams: Exam[];
  interactions: Interaction[];
  instrumentStatus: {
    healthLiteracy: 'Pendente' | 'Enviado' | 'Respondido';
    nutritionalLiteracy: 'Pendente' | 'Enviado' | 'Respondido';
    mentalHealth: 'Pendente' | 'Enviado' | 'Respondido';
    socialSupport: 'Pendente' | 'Enviado' | 'Respondido';
    engagementPAM: 'Pendente' | 'Enviado' | 'Respondido';
  };
}

export interface CareLineExam {
  id: string;
  name: string;
  frequency: string;
}

export interface CareLine {
  id: string;
  name: string;
  description: string;
  color: string;
  defaultExams: CareLineExam[];
  goals: string[];
  actions: string[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  type: 'Clínico' | 'Sistema' | 'Cadastro';
}

export interface CIDFinancial {
  cid: string;
  disease: string;
  investment: number;
  avoidedCost: number;
  savings: number;
  roi: number;
}
