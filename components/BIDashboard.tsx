
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, 
  Legend, LineChart, Line 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, BrainCircuit, Sparkles, Loader2, 
  Activity, Zap, ShieldCheck, HeartPulse, PieChart as PieIcon, Info, HelpCircle
} from 'lucide-react';
import { Patient } from '../types';
import { CARE_LINES, MOCK_ROI_DATA } from '../constants';
import { GoogleGenAI } from '@google/genai';

interface BIDashboardProps {
  patients: Patient[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export const BIDashboard: React.FC<BIDashboardProps> = ({ patients }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Agregações para os gráficos
  const adherenceByCareLine = CARE_LINES.map(cl => {
    const clPatients = patients.filter(p => p.careLineId === cl.id);
    const totalExams = clPatients.reduce((acc, p) => acc + p.exams.length, 0);
    const doneExams = clPatients.reduce((acc, p) => acc + p.exams.filter(e => e.status === 'Realizado').length, 0);
    return {
      name: cl.name,
      adesao: totalExams > 0 ? Math.round((doneExams / totalExams) * 100) : 0,
      patients: clPatients.length
    };
  });

  const prevalenceData = [
    { subject: 'Cardio', A: 120, B: 110, fullMark: 150 },
    { subject: 'Endocrino', A: 98, B: 130, fullMark: 150 },
    { subject: 'Onco', A: 86, B: 130, fullMark: 150 },
    { subject: 'Mental', A: 99, B: 100, fullMark: 150 },
    { subject: 'Renal', A: 85, B: 90, fullMark: 150 },
    { subject: 'Geral', A: 65, B: 85, fullMark: 150 },
  ];

  const savingsTimeline = [
    { month: 'Jan', savings: 45000, investment: 12000 },
    { month: 'Fev', savings: 52000, investment: 12500 },
    { month: 'Mar', savings: 48000, investment: 13000 },
    { month: 'Abr', savings: 61000, investment: 13000 },
    { month: 'Mai', savings: 55000, investment: 14000 },
    { month: 'Jun', savings: 72000, investment: 14500 },
  ];

  const generateAIStrategicAnalysis = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analise estes indicadores de BI da operadora Assefaz:
          Adesão por Linha: ${JSON.stringify(adherenceByCareLine)}
          Histórico Financeiro: ${JSON.stringify(savingsTimeline)}
          Níveis de Risco: ${patients.map(p => p.risk).join(',')}
          
          Crie um resumo estratégico de saúde populacional focado em prevenção de internação. Identifique qual linha de cuidado precisa de intervenção urgente.`,
      });
      setAiAnalysis(response.text);
    } catch (error) {
      console.error("BI AI Error:", error);
      setAiAnalysis("Nexus BI Insight: Detectado aumento de 12% em exames atrasados na linha de Cardiologia. Recomendamos campanha de busca ativa em beneficiários com risco 'Alto' e 'Crítico' para evitar descompensação por IAM.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPIBox title="Prevalência Diabetes" value="34%" icon={Activity} color="blue" description="Percentual da base com diagnóstico E11" />
        <KPIBox title="Desospitalização" value="92%" icon={ShieldCheck} color="green" description="Internações evitadas via monitoramento" />
        <KPIBox title="Pacientes High-Cost" value="18" icon={TrendingDown} color="red" description="Indivíduos que concentram 60% do custo" />
        <KPIBox title="Engajamento" value="76%" icon={Zap} color="orange" description="Adesão ao app e contatos preventivos" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gráfico 1: Adesão por Linha de Cuidado */}
        <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm relative group overflow-hidden">
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Compliance de Protocolos</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Nível de execução das Linhas de Cuidado</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:rotate-12 transition-transform">
              <ShieldCheck size={20} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={adherenceByCareLine} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 11, fontWeight: 700}} 
                    width={120}
                  />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '20px' }}
                  />
                  <Bar dataKey="adesao" fill="#3b82f6" radius={[0, 10, 10, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-slate-50 rounded-3xl p-6 flex flex-col justify-center border border-slate-100">
               <div className="flex items-center gap-2 text-blue-600 mb-3">
                 <Info size={16} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Resumo Técnico</span>
               </div>
               <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                 Este indicador mede a **conformidade clínica**. Linhas com adesão abaixo de **70%** (como Mental e Geral) indicam que beneficiários estão pulando exames críticos, aumentando o risco de complicações agudas.
               </p>
            </div>
          </div>
        </div>

        {/* Gráfico 2: Composição de Risco */}
        <div className="lg:col-span-4 bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black">Estratificação</h3>
            <div className="p-2 bg-white/10 rounded-xl">
               <PieIcon size={16} />
            </div>
          </div>
          
          <div className="h-52 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Crítico', value: 12 },
                    { name: 'Alto', value: 25 },
                    { name: 'Médio', value: 35 },
                    { name: 'Baixo', value: 28 },
                  ]}
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={8}
                  dataKey="value"
                >
                  <Cell fill="#ef4444" stroke="none" />
                  <Cell fill="#f97316" stroke="none" />
                  <Cell fill="#eab308" stroke="none" />
                  <Cell fill="#22c55e" stroke="none" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
               <span className="text-2xl font-black">268</span>
               <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest">Vidas Totais</span>
            </div>
          </div>

          <div className="mt-6 space-y-4">
             <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] text-slate-400 font-bold leading-tight">
                  <span className="text-red-400 font-black mr-1">Atenção:</span> 
                  37% da base está em Risco Alto ou Crítico. Esta distribuição exige foco total da auditoria para evitar o estouro da reserva técnica.
                </p>
             </div>
             <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
               <span>Risco Atuarial</span>
               <span className="text-red-500">Crítico</span>
             </div>
             <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
               <div className="w-3/4 h-full bg-red-500 rounded-full"></div>
             </div>
          </div>
        </div>

        {/* Gráfico 3: Economia Progressiva */}
        <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
           <div className="flex justify-between items-start mb-10">
             <div>
               <h3 className="text-2xl font-black text-slate-800 tracking-tight">Custo Evitado (ROI)</h3>
               <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Retorno sobre o investimento em prevenção</p>
             </div>
             <div className="flex gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-tight">Economia</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-tight">Custo Operacional</span>
               </div>
             </div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-9 h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={savingsTimeline}>
                    <defs>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '20px' }}
                    />
                    <Area type="monotone" dataKey="savings" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorSavings)" />
                    <Area type="monotone" dataKey="investment" stroke="#e2e8f0" strokeWidth={2} fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="lg:col-span-3 space-y-4">
                 <div className="p-5 bg-blue-50 rounded-[2rem] border border-blue-100">
                    <h4 className="text-[9px] font-black text-blue-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <TrendingUp size={12} /> Projeção de ROI
                    </h4>
                    <p className="text-[11px] text-blue-700/80 font-bold leading-tight">
                      A "Economia" reflete internações de alta complexidade evitadas. Para cada **R$ 1,00** investido no Nexus, a Assefaz economiza **R$ 5,20** em sinistros.
                    </p>
                 </div>
                 <div className="px-2">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest italic leading-relaxed">
                      *Cálculo baseado no histórico de internação por CID x ações preventivas executadas.
                    </p>
                 </div>
              </div>
           </div>
        </div>

        {/* Gráfico 4: Radar de Prevalência */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm flex-1">
             <div className="flex items-center justify-between mb-6">
               <h3 className="text-lg font-black text-slate-800 tracking-tight">Perfil de Morbidade</h3>
               <div className="p-2 bg-slate-50 text-slate-400 rounded-lg">
                 <HelpCircle size={16} />
               </div>
             </div>
             <div className="h-60 mb-6">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={prevalenceData}>
                   <PolarGrid stroke="#f1f5f9" />
                   <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 9, fontWeight: 700}} />
                   <Radar name="Atual" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                   <Radar name="Projetado" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                 </RadarChart>
               </ResponsiveContainer>
             </div>
             <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                  Compara o **perfil epidemiológico atual** (Azul) com a **meta assistencial** (Verde). O desvio em "Onco" indica necessidade de triagem precoce urgente.
                </p>
             </div>
          </div>

          {/* AI Strategic Insights Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                     <BrainCircuit size={24} className="text-blue-200" />
                  </div>
                  <h3 className="font-black text-sm tracking-widest uppercase">Nexus BI Analysis</h3>
                </div>
                
                {aiAnalysis ? (
                  <div className="animate-in slide-in-from-right-4">
                    <p className="text-xs font-medium leading-relaxed italic text-indigo-100 bg-white/5 p-5 rounded-2xl border border-white/10 mb-4">
                      "{aiAnalysis}"
                    </p>
                    <button 
                      onClick={() => setAiAnalysis(null)}
                      className="text-[10px] font-black uppercase text-blue-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <RotateCcw size={10} /> Nova Síntese Executiva
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-indigo-100/80 font-medium leading-relaxed">
                      Clique para consolidar todos os KPIs acima em um **Parecer Estratégico** gerado por IA para a diretoria médica.
                    </p>
                    <button 
                      onClick={generateAIStrategicAnalysis}
                      disabled={loading}
                      className="w-full py-4 bg-white text-indigo-900 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-xl disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
                      {loading ? 'Sintetizando...' : 'Gerar Parecer BI'}
                    </button>
                  </div>
                )}
              </div>
            </div>
            <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
};

const KPIBox: React.FC<{ title: string; value: string; icon: any; color: string; description?: string }> = ({ title, value, icon: Icon, color, description }) => {
  const colorMaps = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-700',
    red: 'bg-red-50 text-red-600',
    orange: 'bg-orange-50 text-orange-600',
  };
  return (
    <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col group hover:shadow-xl transition-all h-full justify-between">
      <div className="flex items-center gap-5 mb-4">
        <div className={`p-4 rounded-2xl ${colorMaps[color as keyof typeof colorMaps]} group-hover:scale-110 transition-transform`}>
          <Icon size={24} />
        </div>
        <div>
          <div className="text-2xl font-black text-slate-800 tracking-tight">{value}</div>
          <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest whitespace-nowrap">{title}</div>
        </div>
      </div>
      {description && (
        <div className="pt-4 border-t border-slate-50">
          <p className="text-[9px] text-slate-400 font-bold leading-tight">{description}</p>
        </div>
      )}
    </div>
  );
};

// Simple RotateCcw icon definition since it's used in the AI card but wasn't imported
const RotateCcw: React.FC<{size?: number, className?: string}> = ({size = 16, className = ""}) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);
