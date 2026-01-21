
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './components/Overview';
import { ROIAnalytics } from './components/ROIAnalytics';
import { PatientRow } from './components/PatientRow';
import { PatientDetailModal } from './components/PatientDetailModal';
import { ProtocolManagementModal } from './components/ProtocolManagementModal';
import { AddPatientModal } from './components/AddPatientModal';
import { AICopilot } from './components/AICopilot';
import { ReportsAudit } from './components/ReportsAudit';
import { HealthMap } from './components/HealthMap';
import { BIDashboard } from './components/BIDashboard';
import { MOCK_PATIENTS, CARE_LINES } from './constants';
import { Patient, CareLine, AuditLog } from './types';
import { Search, Plus, Bell, TrendingUp } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [riskFilter, setRiskFilter] = useState('Todos');
  const [careLineFilter, setCareLineFilter] = useState('Todas');
  const [managingCareLine, setManagingCareLine] = useState<CareLine | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [careLines, setCareLines] = useState<CareLine[]>(CARE_LINES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: '1', timestamp: '14/11 10:20', action: 'Sistema Nexus Iniciado', user: 'Admin', details: 'Dashboard carregado com sucesso', type: 'Sistema' }
  ]);

  const addLog = (action: string, details: string, type: AuditLog['type'] = 'Clínico') => {
    const newLog: AuditLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      action,
      user: 'Mariana Santos',
      details,
      type
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const filteredPatients = useMemo(() => {
    return patients.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.cid.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRisk = riskFilter === 'Todos' || p.risk === riskFilter;
      const matchesCareLine = careLineFilter === 'Todas' || p.careLineId === careLineFilter;
      return matchesSearch && matchesRisk && matchesCareLine;
    });
  }, [searchTerm, riskFilter, careLineFilter, patients]);

  const handleUpdatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
    if (selectedPatient?.id === updatedPatient.id) {
      setSelectedPatient(updatedPatient);
    }
    addLog(`Atualização Clínica: ${updatedPatient.name}`, `Prontuário editado por Mariana Santos`, 'Clínico');
  };

  const handleSavePatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev]);
    setIsAddModalOpen(false);
    setActiveTab('patients');
    addLog(`Novo Beneficiário`, `${newPatient.name} cadastrado no sistema`, 'Cadastro');
  };

  const handleUpdateCareLine = (updatedCareLine: CareLine) => {
    setCareLines(prev => prev.map(cl => cl.id === updatedCareLine.id ? updatedCareLine : cl));
    setManagingCareLine(null);
    addLog(`Protocolo Alterado`, `Linha de ${updatedCareLine.name} atualizada`, 'Sistema');
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-10">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'Nexus • Painel Executivo' : 
               activeTab === 'bi' ? 'Inteligência Assistencial (BI)' :
               activeTab === 'patients' ? 'Monitoramento Ativo' : 
               activeTab === 'carelines' ? 'Linhas de Cuidado' : 
               activeTab === 'healthmap' ? 'Rede Credenciada' : 'Nexus Assefaz'}
            </h2>
            <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Central de Inteligência Assefaz</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end border-r border-slate-200 pr-8">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Compliance</p>
              <div className="text-blue-600 font-black text-lg flex items-center gap-2"><TrendingUp size={18}/> 98.1%</div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-3 bg-white text-slate-400 rounded-2xl border border-slate-100 shadow-sm hover:text-blue-600 transition-all">
                <Bell size={22} />
              </button>
              <img src="https://picsum.photos/id/64/100/100" className="w-12 h-12 rounded-2xl shadow-xl ring-4 ring-blue-50" />
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && <Overview />}
        {activeTab === 'bi' && <BIDashboard patients={patients} />}
        {activeTab === 'roi' && <ROIAnalytics />}
        {activeTab === 'healthmap' && <HealthMap patients={patients} />}
        {activeTab === 'exams' && <ReportsAudit patients={patients} auditLogs={auditLogs} />}

        {activeTab === 'patients' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
                 <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Filtros de Gestão</h3>
                 <div className="flex flex-wrap gap-4">
                    {['Todos', 'Baixo', 'Médio', 'Alto', 'Crítico'].map(r => (
                      <button key={r} onClick={() => setRiskFilter(r)} className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${riskFilter === r ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                        {r}
                      </button>
                    ))}
                 </div>
              </div>
              <div className="lg:col-span-4">
                 <AICopilot patients={patients} />
              </div>
            </div>

            <div className="flex items-center gap-5 bg-white/70 backdrop-blur-xl p-6 rounded-[2.5rem] border border-slate-200 shadow-xl sticky top-6 z-40">
              <div className="relative flex-1 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input type="text" placeholder="Pesquisar beneficiário ou CID..." className="w-full pl-14 pr-6 py-4 bg-slate-50/50 border-none rounded-3xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-3xl hover:bg-blue-700 transition-all font-black text-sm shadow-lg shadow-blue-500/20">
                <Plus size={20} /> Novo Cadastro
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredPatients.map((patient) => (
                <PatientRow key={patient.id} patient={patient} careLineColor={careLines.find(cl => cl.id === patient.careLineId)?.color || 'bg-slate-300'} onSelect={(p) => setSelectedPatient(p)} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'carelines' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in duration-500">
            {careLines.map((cl) => (
              <div key={cl.id} className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
                <div className={`w-20 h-20 rounded-[2rem] ${cl.color} flex items-center justify-center mb-10 shadow-2xl group-hover:scale-110 transition-transform`}>
                  <TrendingUp className="text-white" size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">{cl.name}</h3>
                <p className="text-slate-500 mb-10 font-medium text-lg italic">{cl.description}</p>
                <div className="space-y-4 mb-10">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocolo Base ({cl.defaultExams.length} itens)</p>
                  <div className="flex flex-wrap gap-2">
                    {cl.defaultExams.slice(0, 3).map(ex => (
                      <span key={ex.id} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600">{ex.name}</span>
                    ))}
                    {cl.defaultExams.length > 3 && <span className="text-[10px] font-bold text-slate-400">+{cl.defaultExams.length - 3} mais</span>}
                  </div>
                </div>
                <button onClick={() => setManagingCareLine(cl)} className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-sm hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">
                  Gerenciar Protocolo CID
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} onUpdatePatient={handleUpdatePatient} />}
      {isAddModalOpen && <AddPatientModal onClose={() => setIsAddModalOpen(false)} onSave={handleSavePatient} />}
      {managingCareLine && <ProtocolManagementModal careLine={managingCareLine} onClose={() => setManagingCareLine(null)} onSave={handleUpdateCareLine} />}
    </div>
  );
};

export default App;
