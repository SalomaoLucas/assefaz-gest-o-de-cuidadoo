
import { Patient, CareLine, CIDFinancial } from './types';

export const CARE_LINES: CareLine[] = [
  { 
    id: '1', 
    name: 'Endocrinologia', 
    description: 'Monitoramento de Diabetes, tireoide e distúrbios hormonais.', 
    color: 'bg-blue-500',
    defaultExams: [
      { id: 'd1', name: 'Hemoglobina Glicada', frequency: 'Trimestral' },
      { id: 'd2', name: 'Glicemia de Jejum', frequency: 'Mensal' },
      { id: 'd3', name: 'TSH / T4 Livre', frequency: 'Semestral' }
    ],
    goals: ['Estabilização da Glicemia', 'Redução de Hemoglobina Glicada < 7%', 'Prevenção de Pé Diabético'],
    actions: ['Monitoramento de Glicemia', 'Revisão Medicamentosa', 'Exame Físico de Extremidades']
  },
  { 
    id: '2', 
    name: 'Cardiologia', 
    description: 'Prevenção e controle de Hipertensão e doenças cardíacas.', 
    color: 'bg-red-500',
    defaultExams: [
      { id: 'd4', name: 'ECG', frequency: 'Semestral' },
      { id: 'd5', name: 'Ecocardiograma', frequency: 'Anual' },
      { id: 'd6', name: 'Perfil Lipídico', frequency: 'Semestral' }
    ],
    goals: ['Controle de PA < 130/80', 'Redução de Eventos Isquêmicos', 'Gestão de Dislipidemia'],
    actions: ['Aferição Semanal de PA', 'Acompanhamento Cardiológico', 'Monitoramento de Estatinas']
  },
  { 
    id: '3', 
    name: 'Oncologia', 
    description: 'Acompanhamento oncológico especializado e preventivo.', 
    color: 'bg-purple-500',
    defaultExams: [
      { id: 'd7', name: 'PSA / Marcadores', frequency: 'Semestral' },
      { id: 'd8', name: 'Tomografia de Controle', frequency: 'Anual' },
      { id: 'd10', name: 'Mamografia (se aplicável)', frequency: 'Anual' }
    ],
    goals: ['Remissão Sustentada', 'Gestão de Efeitos Colaterais', 'Prevenção de Recidiva'],
    actions: ['Avaliação de Marcadores', 'Exames de Imagem', 'Suporte Oncológico Direto']
  },
  { 
    id: '4', 
    name: 'Saúde Mental', 
    description: 'Suporte psicológico e gestão de transtornos de humor.', 
    color: 'bg-teal-500',
    defaultExams: [
      { id: 'd9', name: 'Avaliação Cognitiva', frequency: 'Semestral' },
      { id: 'd11', name: 'Sessão de Psicoterapia', frequency: 'Semanal' }
    ],
    goals: ['Estabilidade de Humor', 'Reinserção Social', 'Redução de Uso de Sedativos'],
    actions: ['Psicoterapia Contínua', 'Avaliação de Escalas de Humor', 'Monitoramento Farmacológico']
  },
];

export const MOCK_ROI_DATA: CIDFinancial[] = [
  { cid: 'E11', disease: 'Diabetes Type 2', investment: 12500, avoidedCost: 85000, savings: 72500, roi: 5.8 },
  { cid: 'I10', disease: 'Hipertensão', investment: 8400, avoidedCost: 42000, savings: 33600, roi: 4.0 },
  { cid: 'I25', disease: 'Cardiopatia', investment: 15000, avoidedCost: 120000, savings: 105000, roi: 7.0 },
  { cid: 'C61', disease: 'Câncer de Próstata', investment: 45000, avoidedCost: 280000, savings: 235000, roi: 5.2 },
  { cid: 'C50', disease: 'Câncer de Mama', investment: 38000, avoidedCost: 195000, savings: 157000, roi: 5.1 },
  { cid: 'F32', disease: 'Depressão', investment: 12000, avoidedCost: 35000, savings: 23000, roi: 2.9 },
  { cid: 'E03', disease: 'Hipotireoidismo', investment: 4200, avoidedCost: 18000, savings: 13800, roi: 4.2 },
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P001',
    name: 'José da Silva',
    age: 64,
    sex: 'Masculino',
    race: 'Pardo',
    municipality: 'Brasília',
    neighborhood: 'Asa Norte',
    cid: 'E11.9',
    cidSecondary: 'I10',
    comorbidities: ['Obesidade Grau 1', 'Dislipidemia'],
    disease: 'Diabetes mellitus tipo 2',
    careLineId: '1',
    risk: 'Alto',
    phone: '(61) 99876-5432',
    email: 'jose.silva@email.com',
    lastContact: '2023-10-25',
    location: 'Asa Norte, Brasília, DF',
    exams: [
      { id: 'e1', name: 'Hemoglobina Glicada', frequency: 'Trimestral', status: 'Atrasado' },
      { id: 'e2', name: 'Glicemia de Jejum', frequency: 'Mensal', status: 'Realizado', date: '2023-11-10' },
      { id: 'e3', name: 'Fundo de Olho', frequency: 'Anual', status: 'Pendente' },
    ],
    interactions: [
      { id: 'i1', date: '2023-10-20', networkAction: 'Visita ao Pronto-Socorro - CID R10', managementAction: 'Gestor entrou em contato para alinhamento do plano de cuidado' }
    ],
    instrumentStatus: {
      healthLiteracy: 'Respondido',
      nutritionalLiteracy: 'Pendente',
      mentalHealth: 'Pendente',
      socialSupport: 'Respondido',
      engagementPAM: 'Pendente'
    }
  },
  {
    id: 'P002',
    name: 'Maria Oliveira',
    age: 52,
    sex: 'Feminino',
    race: 'Branca',
    municipality: 'Rio de Janeiro',
    neighborhood: 'Copacabana',
    cid: 'I10',
    comorbidities: ['Estresse Crônico'],
    disease: 'Hipertensão Essencial',
    careLineId: '2',
    risk: 'Médio',
    phone: '(21) 98822-1144',
    email: 'maria.oliveira@email.com',
    lastContact: '2023-11-01',
    location: 'Copacabana, Rio de Janeiro, RJ',
    exams: [
      { id: 'e4', name: 'ECG', frequency: 'Semestral', status: 'Realizado', date: '2023-10-15' },
      { id: 'e5', name: 'Perfil Lipídico', frequency: 'Semestral', status: 'Pendente' },
    ],
    interactions: [],
    instrumentStatus: {
      healthLiteracy: 'Pendente',
      nutritionalLiteracy: 'Pendente',
      mentalHealth: 'Respondido',
      socialSupport: 'Enviado',
      engagementPAM: 'Pendente'
    }
  }
];
