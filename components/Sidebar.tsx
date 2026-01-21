
// Added missing React import to resolve TypeScript error in line 10
import React from 'react';
import { LayoutDashboard, Users, HeartPulse, ClipboardList, TrendingUp, LogOut, Map, BarChart3 } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'patients', icon: Users, label: 'Monitoramento' },
    { id: 'dashboard', icon: LayoutDashboard, label: 'Estratégico' },
    { id: 'bi', icon: BarChart3, label: 'Inteligência BI' },
    { id: 'carelines', icon: HeartPulse, label: 'Linhas de Cuidado' },
    { id: 'healthmap', icon: Map, label: 'Rede Credenciada' },
    { id: 'roi', icon: TrendingUp, label: 'ROI Financeiro' },
    { id: 'exams', icon: ClipboardList, label: 'Auditoria' },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0 z-50 shadow-2xl shadow-slate-200/50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
            <span className="text-white font-black text-2xl italic">N</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter">Modu<span className="text-blue-600 font-medium">Nexus</span></h1>
        </div>

        <nav className="space-y-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
                activeTab === item.id
                  ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/40 translate-x-2'
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={18} strokeWidth={3} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8">
        <div className="p-6 bg-blue-50 rounded-[2.5rem] border border-blue-100 mb-6">
           <p className="text-[9px] font-black text-blue-800 uppercase tracking-widest mb-2">Suporte Assefaz</p>
           <p className="text-[10px] text-blue-600/70 font-bold leading-tight">Canal direto com a coordenação médica.</p>
        </div>
        <button className="w-full flex items-center gap-4 px-5 py-4 text-slate-400 hover:text-red-600 transition-colors text-[10px] font-black uppercase tracking-widest group">
          <LogOut size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
          Desconectar
        </button>
      </div>
    </div>
  );
};
