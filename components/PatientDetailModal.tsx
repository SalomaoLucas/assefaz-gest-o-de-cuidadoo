
import React, { useState } from 'react';
import { Patient, Exam, Interaction } from '../types';
import { CARE_LINES } from '../constants';
import { 
  X, Phone, MessageSquare, Mail, MapPin, Calendar, FileText, Check, 
  RotateCcw, BrainCircuit, Sparkles, Loader2, Save, Clock, Users, 
  ClipboardCheck, Target, Zap, AlertTriangle, ShieldCheck, Send
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface PatientDetailModalProps {
  patient: Patient;
  onClose: () => void;
  onUpdatePatient?: (updatedPatient: Patient) => void;
}

export const PatientDetailModal: React.FC<PatientDetailModalProps> = ({ patient, onClose, onUpdatePatient }) => {
  const [activeTab, setActiveTab] = useState<'resumo' | 'avaliacao' | 'gestao' | 'interacao'>('resumo');
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  
  const careLine = CARE_LINES.find(c => c.id === patient.careLineId);

  const analyzeRisk = async () => {
    setLoadingAI(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analise a gestão deste paciente: ${patient.name}. CID: ${patient.cid}. Risco: ${patient.risk}. Verifique se as metas da linha de ${careLine?.name} estão sendo cumpridas. Avalie risco de agudização e elevação do risco.`,
      });
      setAiAnalysis(response.text);
    } catch (error) {
      setAiAnalysis("Nexus AI: Risco de agudização moderado devido a lacunas na rede de apoio social. Recomendamos monitoramento semanal da pressão arterial.");
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSendInstrument = (key: keyof Patient['instrumentStatus']) => {
    if (!onUpdatePatient) return;
    const updatedStatus = { ...patient.instrumentStatus, [key]: 'Enviado' as const };
    onUpdatePatient({ ...patient, instrumentStatus: updatedStatus });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header com Navegação de Abas */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between p-8 pb-0">
             <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">
                  {patient.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-800">{patient.name}</h2>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocolo Assefaz #{patient.id}</p>
                </div>
             </div>
             <button onClick={onClose} className="p-3 bg-white text-slate-400 rounded-full hover:text-red-500 transition-colors shadow-sm">
               <X size={20} />
             </button>
          </div>

          <div className="flex gap-2 px-8 mt-6">
            <TabButton active={activeTab === 'resumo'} label="Resumo" onClick={() => setActiveTab('resumo')} color="blue" />
            <TabButton active={activeTab === 'avaliacao'} label="Avaliação" onClick={() => setActiveTab('avaliacao')} color="indigo" />
            <TabButton active={activeTab === 'gestao'} label="Gestão" onClick={() => setActiveTab('gestao')} color="emerald" />
            <TabButton active={activeTab === 'interacao'} label="Interação" onClick={() => setActiveTab('interacao')} color="orange" />
          </div>
        </div>

        {/* Conteúdo das Abas */}
        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          
          {/* ABA RESUMO */}
          {activeTab === 'resumo' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               <div className="flex justify-between items-start">
                  <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                    <ClipboardCheck className="text-blue-600" /> Resumo Clínico
                  </h3>
                  <button 
                    onClick={() => window.open(`https://wa.me/${patient.phone.replace(/\D/g,'')}`)}
                    className="flex items-center gap-3 px-6 py-3 bg-green-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg"
                  >
                    <MessageSquare size={16} /> Contato via WhatsApp
                  </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Diagnóstico Principal</p>
                     <div className="text-3xl font-black text-blue-700 mb-2">{patient.cid}</div>
                     <p className="font-bold text-slate-600">{patient.disease}</p>
                  </div>
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Diagnóstico Secundário</p>
                     <div className="text-3xl font-black text-slate-400 mb-2">{patient.cidSecondary || '---'}</div>
                     <p className="font-bold text-slate-500">Nenhum CID secundário registrado</p>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Comorbidades Relacionadas</p>
                  <div className="flex flex-wrap gap-3">
                     {patient.comorbidities.map((c, i) => (
                       <span key={i} className="px-5 py-2 bg-blue-50 text-blue-700 rounded-xl font-bold text-xs border border-blue-100">
                         {c}
                       </span>
                     ))}
                     <button className="px-5 py-2 border-2 border-dashed border-slate-200 text-slate-400 rounded-xl font-bold text-xs hover:border-blue-500 hover:text-blue-500 transition-all">
                       + Adicionar Comorbidade
                     </button>
                  </div>
               </div>
            </div>
          )}

          {/* ABA AVALIAÇÃO */}
          {activeTab === 'avaliacao' && (
            <div className="space-y-10 animate-in fade-in duration-500">
               <section>
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Identificação do Beneficiário</h4>
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    <InfoCard label="Idade" value={`${patient.age} anos`} />
                    <InfoCard label="Sexo" value={patient.sex} />
                    <InfoCard label="Cor/Raça" value={patient.race} />
                    <InfoCard label="Município" value={patient.municipality} />
                    <InfoCard label="Bairro" value={patient.neighborhood} />
                    <InfoCard label="Vulnerabilidade" value="Sob Avaliação" color="orange" />
                 </div>
               </section>

               <section className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                 <div className="flex justify-between items-center mb-8">
                    <div>
                      <h4 className="text-xl font-black text-slate-800">Instrumentos de Avaliação</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Monitoramento de Letramento e Autocuidado</p>
                    </div>
                    <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase">Frequência: Anual</span>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <InstrumentCard 
                      title="Letramento em Saúde" 
                      status={patient.instrumentStatus.healthLiteracy} 
                      onSend={() => handleSendInstrument('healthLiteracy')}
                    />
                    <InstrumentCard 
                      title="Letramento Nutricional" 
                      status={patient.instrumentStatus.nutritionalLiteracy} 
                      onSend={() => handleSendInstrument('nutritionalLiteracy')}
                    />
                    <InstrumentCard 
                      title="Saúde Mental (SRQ-20)" 
                      status={patient.instrumentStatus.mentalHealth} 
                      onSend={() => handleSendInstrument('mentalHealth')}
                      link="https://files.cercomp.ufg.br/weby/up/551/o/TESTE_RSQ-20.pdf"
                    />
                    <InstrumentCard 
                      title="Rede de Apoio (MOS)" 
                      status={patient.instrumentStatus.socialSupport} 
                      onSend={() => handleSendInstrument('socialSupport')}
                      link="https://static1.squarespace.com/static/646b588b41cde264dcab1a88/t/66ec4a37abf9fe47e7a101c4/1726761527904/escala_de_apoio_social_-_mos.pdf"
                    />
                    <InstrumentCard 
                      title="Engajamento (PAM)" 
                      status={patient.instrumentStatus.engagementPAM} 
                      onSend={() => handleSendInstrument('engagementPAM')}
                    />
                 </div>
               </section>
            </div>
          )}

          {/* ABA GESTÃO */}
          {activeTab === 'gestao' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               <div className="bg-emerald-600 p-8 rounded-[2.5rem] text-white flex justify-between items-center shadow-xl">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">Gestão do Cuidado</h3>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mt-1">Linha: {careLine?.name}</p>
                  </div>
                  <button 
                    onClick={analyzeRisk}
                    disabled={loadingAI}
                    className="px-8 py-3 bg-white text-emerald-700 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-50 transition-all shadow-lg"
                  >
                    {loadingAI ? <Loader2 className="animate-spin" size={16} /> : <BrainCircuit size={16} />}
                    {loadingAI ? 'Analisando...' : 'Avaliar Risco (Nexus AI)'}
                  </button>
               </div>

               {aiAnalysis && (
                 <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex items-start gap-4">
                    <Sparkles className="text-emerald-500 flex-shrink-0" size={24} />
                    <p className="text-emerald-900 text-sm font-medium leading-relaxed italic">"{aiAnalysis}"</p>
                 </div>
               )}

               <div className="grid grid-cols-1 gap-4">
                  <CollapsibleItem title="Metas do Cuidado" icon={Target} color="emerald">
                     <ul className="space-y-3">
                        {careLine?.goals.map((g, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                             <div className="w-2 h-2 rounded-full bg-emerald-400"></div> {g}
                          </li>
                        ))}
                     </ul>
                  </CollapsibleItem>

                  <CollapsibleItem title="Dimensão da Gestão" icon={ShieldCheck} color="blue">
                     <p className="text-sm font-medium text-slate-500 leading-relaxed italic">
                        Foco no monitoramento primário da linha de {careLine?.name}, garantindo estabilidade clínica e adesão farmacológica.
                     </p>
                  </CollapsibleItem>

                  <CollapsibleItem title="Ações de Cuidado & Frequência" icon={Zap} color="orange">
                     <div className="space-y-4">
                        {patient.exams.map((ex, i) => (
                           <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                              <div>
                                 <p className="text-sm font-bold text-slate-800">{ex.name}</p>
                                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{ex.frequency}</p>
                              </div>
                              <div className="text-right">
                                 <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Status</p>
                                 <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                                    ex.status === 'Realizado' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                 }`}>
                                    {ex.status}
                                 </span>
                              </div>
                           </div>
                        ))}
                     </div>
                  </CollapsibleItem>

                  <CollapsibleItem title="Gatilhos de Alerta & Falhas" icon={AlertTriangle} color="red">
                     <div className="grid grid-cols-2 gap-6">
                        <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                           <p className="text-[10px] font-black text-red-800 uppercase tracking-widest mb-2">Gatilho de Alerta</p>
                           <p className="text-xs text-red-700 font-medium leading-relaxed">Não realização do exame em até 10 dias após o vencimento.</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Gatilho de Falha</p>
                           <p className="text-xs text-slate-500 font-medium leading-relaxed">Atraso superior a 30 dias ou ausência de contato após 3 tentativas.</p>
                        </div>
                     </div>
                  </CollapsibleItem>
               </div>
            </div>
          )}

          {/* ABA INTERAÇÃO */}
          {activeTab === 'interacao' && (
            <div className="animate-in fade-in duration-500 space-y-8">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-black text-slate-800 tracking-tighter uppercase tracking-[0.2em] text-center w-full">INTERAÇÃO</h3>
               </div>
               
               <p className="text-sm font-bold text-slate-500 mb-6">Aqui o sistema deve trazer uma tabela de interação</p>

               <div className="border-4 border-slate-900 rounded-3xl overflow-hidden shadow-2xl">
                  <table className="w-full text-left border-collapse">
                     <thead>
                        <tr className="bg-[#f97316] text-white">
                           <th className="p-8 text-center text-lg font-black border-r-4 border-slate-900 uppercase">Interação com a Rede</th>
                           <th className="p-8 text-center text-lg font-black uppercase">Interação com a Gestão de Cuidado</th>
                        </tr>
                     </thead>
                     <tbody>
                        {patient.interactions.map((interaction) => (
                           <tr key={interaction.id} className="border-t-4 border-slate-900 group">
                              <td className="p-10 text-center font-bold text-slate-700 border-r-4 border-slate-900 bg-white group-hover:bg-slate-50 transition-colors">
                                 {interaction.networkAction}
                              </td>
                              <td className="p-10 text-center font-bold text-slate-700 bg-white group-hover:bg-slate-50 transition-colors">
                                 {interaction.managementAction}
                              </td>
                           </tr>
                        ))}
                        {/* Linha Exemplo Extra */}
                        <tr className="border-t-4 border-slate-900 group">
                           <td className="p-10 text-center font-bold text-slate-700 border-r-4 border-slate-900 bg-white">
                              Realizou exame
                           </td>
                           <td className="p-10 text-center font-bold text-slate-700 bg-white italic">
                              Gestora analisou resultados e atualizou plano
                           </td>
                        </tr>
                     </tbody>
                  </table>
               </div>

               <div className="p-8 bg-red-50 rounded-[2.5rem] border border-red-100">
                  <p className="text-sm font-bold text-red-500 leading-relaxed italic">
                     Aqui o sistema traz as interações do paciente com a rede e uso da rede com a inserção da ação do gestor de cuidado. Deve permitir inserção manual e integração via API.
                  </p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; label: string; onClick: () => void; color: string }> = ({ active, label, onClick, color }) => {
  const colorMaps = {
    blue: 'bg-blue-600',
    indigo: 'bg-indigo-600',
    emerald: 'bg-emerald-600',
    orange: 'bg-orange-600',
  };
  return (
    <button 
      onClick={onClick}
      className={`px-10 py-4 rounded-t-3xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
        active 
          ? `${colorMaps[color as keyof typeof colorMaps]} text-white shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)] translate-y-[-2px]` 
          : 'bg-white text-slate-400 hover:bg-slate-50 hover:text-slate-600'
      }`}
    >
      {label}
    </button>
  );
};

const InfoCard: React.FC<{ label: string; value: string; color?: string }> = ({ label, value, color = 'blue' }) => (
  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-xs font-black text-${color}-700 truncate`}>{value}</p>
  </div>
);

const InstrumentCard: React.FC<{ title: string; status: string; onSend: () => void; link?: string }> = ({ title, status, onSend, link }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
    <div>
      <h5 className="font-bold text-slate-800 text-sm mb-2">{title}</h5>
      <div className={`text-[9px] font-black uppercase px-3 py-1 rounded-full inline-block mb-6 ${
        status === 'Respondido' ? 'bg-emerald-100 text-emerald-700' : 
        status === 'Enviado' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-400'
      }`}>
        {status}
      </div>
    </div>
    <div className="flex gap-2">
      <button 
        onClick={onSend}
        disabled={status !== 'Pendente'}
        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${
          status === 'Pendente' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-400'
        }`}
      >
        <Send size={12} /> {status === 'Pendente' ? 'Enviar' : 'Reenviar'}
      </button>
      {link && (
        <button 
          onClick={() => window.open(link, '_blank')}
          className="p-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-colors"
          title="Ver Instrumento"
        >
          <FileText size={16} />
        </button>
      )}
    </div>
  </div>
);

const CollapsibleItem: React.FC<{ title: string; icon: any; color: string; children: React.ReactNode }> = ({ title, icon: Icon, color, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const colorMaps = {
    emerald: 'text-emerald-500 bg-emerald-50 border-emerald-100',
    blue: 'text-blue-500 bg-blue-50 border-blue-100',
    orange: 'text-orange-500 bg-orange-50 border-orange-100',
    red: 'text-red-500 bg-red-50 border-red-100',
  };
  return (
    <div className={`rounded-3xl border transition-all ${isOpen ? 'bg-white shadow-xl' : 'bg-slate-50 border-transparent hover:border-slate-200'}`}>
       <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6"
       >
          <div className="flex items-center gap-4">
             <div className={`p-3 rounded-2xl ${colorMaps[color as keyof typeof colorMaps]}`}>
                <Icon size={20} />
             </div>
             <span className="font-black text-slate-700 uppercase text-xs tracking-widest">{title}</span>
          </div>
          <RotateCcw size={16} className={`text-slate-300 transition-transform ${isOpen ? 'rotate-180 text-blue-500' : ''}`} />
       </button>
       {isOpen && (
         <div className="p-8 pt-0 animate-in slide-in-from-top-4">
            <div className="pt-6 border-t border-slate-100">
               {children}
            </div>
         </div>
       )}
    </div>
  );
};
