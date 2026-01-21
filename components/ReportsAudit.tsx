
import React from 'react';
import { Download, Table, ShieldCheck, History, AlertCircle, TrendingDown, FileSpreadsheet } from 'lucide-react';
import { Patient, AuditLog } from '../types';

interface ReportsAuditProps {
  patients: Patient[];
  auditLogs: AuditLog[];
}

export const ReportsAudit: React.FC<ReportsAuditProps> = ({ patients, auditLogs }) => {
  const delayedExamsTotal = patients.reduce((acc, p) => acc + p.exams.filter(e => e.status === 'Atrasado').length, 0);
  const complianceRate = Math.round((patients.reduce((acc, p) => acc + p.exams.filter(e => e.status === 'Realizado').length, 0) / 
                         patients.reduce((acc, p) => acc + p.exams.length, 0)) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Conformidade Clínica</p>
          <div className="text-4xl font-black text-blue-600 mb-1">{complianceRate}%</div>
          <p className="text-xs text-slate-500 font-medium">Adesão total aos protocolos ativos</p>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${complianceRate}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Gap de Cuidado</p>
          <div className="text-4xl font-black text-red-500 mb-1">{delayedExamsTotal}</div>
          <p className="text-xs text-slate-500 font-medium">Exames em atraso aguardando validação</p>
          <div className="flex items-center gap-2 mt-4 text-red-500 font-bold text-xs">
            <AlertCircle size={14} /> Requer intervenção imediata
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl">
           <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">Ações Rápidas</p>
           <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group">
                <span className="text-sm font-bold flex items-center gap-3">
                  <FileSpreadsheet size={18} className="text-blue-400" /> Exportar BI Mensal
                </span>
                <Download size={16} className="text-slate-500 group-hover:text-white" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group">
                <span className="text-sm font-bold flex items-center gap-3">
                  <ShieldCheck size={18} className="text-green-400" /> Auditoria Conformidade
                </span>
                <Download size={16} className="text-slate-500 group-hover:text-white" />
              </button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Histórico de Auditoria */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <History className="text-blue-600" /> Histórico de Auditoria
            </h3>
            <span className="text-[10px] font-black bg-slate-100 px-3 py-1 rounded-full text-slate-500 uppercase">Live Log</span>
          </div>
          
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {auditLogs.length > 0 ? (
              auditLogs.map((log) => (
                <div key={log.id} className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-start gap-4 hover:bg-white hover:border-blue-100 hover:shadow-lg transition-all">
                  <div className={`p-3 rounded-2xl ${
                    log.type === 'Clínico' ? 'bg-blue-100 text-blue-600' :
                    log.type === 'Sistema' ? 'bg-slate-200 text-slate-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {log.type === 'Clínico' ? <History size={20} /> : <ShieldCheck size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{log.timestamp}</p>
                      <p className="text-xs font-bold text-slate-600">{log.user}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">{log.action}</p>
                    <p className="text-xs text-slate-500 italic">{log.details}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Nenhum evento registrado</p>
              </div>
            )}
          </div>
        </div>

        {/* Tabelas de Performance BI */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <Table className="text-indigo-600" /> Beneficiários Fora de Protocolo
            </h3>
          </div>
          
          <div className="space-y-3">
             {patients.filter(p => p.exams.some(e => e.status === 'Atrasado')).slice(0, 6).map(patient => (
               <div key={patient.id} className="flex items-center justify-between p-4 border border-slate-50 hover:border-red-100 hover:bg-red-50/30 rounded-2xl transition-all group">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-red-100 group-hover:text-red-600 transition-colors">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{patient.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{patient.disease}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-xs font-black text-red-500 uppercase tracking-widest">
                      {patient.exams.filter(e => e.status === 'Atrasado').length} Atraso(s)
                    </p>
                    <button className="text-[10px] text-blue-600 font-bold uppercase hover:underline">Acionar via Gestão</button>
                 </div>
               </div>
             ))}
             {patients.filter(p => p.exams.some(e => e.status === 'Atrasado')).length === 0 && (
               <div className="text-center py-20 bg-green-50 rounded-3xl border border-green-100">
                  <p className="text-green-600 font-black uppercase text-xs">Todos os pacientes em conformidade</p>
               </div>
             )}
          </div>

          <div className="mt-8 p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex items-center gap-4">
            <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200">
               <TrendingDown size={20} />
            </div>
            <div>
              <p className="text-sm font-black text-indigo-900 leading-tight">Potencial de Economia</p>
              <p className="text-xs text-indigo-700/80 font-medium">Regularizar estes pacientes pode reduzir custos em 12% no Q4.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
