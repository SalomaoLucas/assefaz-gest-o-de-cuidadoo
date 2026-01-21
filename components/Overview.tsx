
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Users, AlertTriangle, FileCheck, PhoneCall, ArrowUpRight, ArrowDownRight, Phone, MessageSquare, ChevronRight, Activity, Zap } from 'lucide-react';
import { MOCK_PATIENTS } from '../constants';

const COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

export const Overview: React.FC = () => {
  const riskData = [
    { name: 'Baixo', value: 120 },
    { name: 'Médio', value: 85 },
    { name: 'Alto', value: 45 },
    { name: 'Crítico', value: 18 },
  ];

  // Filtramos os pacientes mais críticos para a home
  const priorityPatients = MOCK_PATIENTS
    .filter(p => p.risk === 'Crítico' || p.risk === 'Alto')
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Vidas Monitoradas" value="268" change="+12%" isPositive={true} icon={Users} color="blue" />
        <StatCard title="Alertas Críticos" value="18" change="+2" isPositive={false} icon={AlertTriangle} color="red" />
        <StatCard title="Exames Atrasados" value="54" change="-5%" isPositive={true} icon={FileCheck} color="yellow" />
        <StatCard title="Contatos Efetivos" value="32" change="+8" isPositive={true} icon={PhoneCall} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Gráfico de Risco - Design de Rosca Moderno */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Estratificação de Risco</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Status em Tempo Real</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Activity size={20} />
            </div>
          </div>
          
          <div className="relative h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  animationDuration={1200}
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-black text-slate-800">268</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pacientes</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            {riskData.map((risk, idx) => (
              <div key={risk.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">{risk.name}</span>
                  <span className="text-sm font-black text-slate-700">{risk.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lista de Ação Imediata - O coração da operadora */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Fila de Contato Prioritário</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Pacientes que requerem atenção</p>
            </div>
            <button className="px-5 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200">
              Gerenciar Fila
            </button>
          </div>

          <div className="space-y-3 overflow-y-auto pr-2 max-h-[480px]">
            {priorityPatients.map((patient) => (
              <div key={patient.id} className="group flex items-center justify-between p-5 rounded-[2rem] bg-white border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-[1.5rem] flex items-center justify-center text-xl font-black shadow-inner ${
                    patient.risk === 'Crítico' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-lg group-hover:text-blue-600 transition-colors leading-tight">{patient.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-black text-slate-500 uppercase border border-slate-200">{patient.cid}</span>
                      <span className="text-xs text-slate-400 font-bold">{patient.disease}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="hidden md:flex flex-col items-end mr-6 text-right">
                     <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full mb-1 ${
                        patient.risk === 'Crítico' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                      }`}>Risco {patient.risk}</span>
                     <span className="text-[10px] text-slate-400 font-bold">Atraso: 12 dias</span>
                  </div>
                  <button 
                    onClick={() => window.open(`tel:${patient.phone}`)}
                    className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                  >
                    <Phone size={18} />
                  </button>
                  <button 
                    onClick={() => window.open(`https://wa.me/${patient.phone.replace(/\D/g,'')}`)}
                    className="p-3.5 bg-green-50 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all shadow-sm"
                  >
                    <MessageSquare size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] relative overflow-hidden shadow-xl">
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-yellow-400">
                <Zap size={24} fill="currentColor" />
              </div>
              <div>
                <h4 className="text-white font-bold leading-tight">Insight Nexus Care</h4>
                <p className="text-slate-400 text-sm mt-1">CIDs do grupo E11 têm 22% mais chances de internação sem contato preventivo este mês.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; change: string; isPositive: boolean; icon: any; color: string }> = ({ title, value, change, isPositive, icon: Icon, color }) => {
  const colorMaps = {
    blue: 'bg-blue-50 text-blue-600 ring-blue-100/50',
    red: 'bg-red-50 text-red-600 ring-red-100/50',
    yellow: 'bg-yellow-50 text-yellow-600 ring-yellow-100/50',
    green: 'bg-green-50 text-green-600 ring-green-100/50',
  };
  return (
    <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group">
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 rounded-[1.5rem] ring-8 ${colorMaps[color as keyof typeof colorMaps]} transition-all group-hover:scale-110`}>
          <Icon size={24} />
        </div>
        <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black ${
          isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </div>
      </div>
      <div className="text-4xl font-black text-slate-800 mb-1 tracking-tight">{value}</div>
      <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{title}</div>
    </div>
  );
};
