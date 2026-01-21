
import React from 'react';
// Fix: Import CARE_LINES from constants and Patient from types
import { Patient } from '../types';
import { CARE_LINES } from '../constants';
import { X, Printer, Download, Calendar, Shield, Activity, MapPin } from 'lucide-react';

interface PatientReportModalProps {
  patient: Patient;
  onClose: () => void;
}

export const PatientReportModal: React.FC<PatientReportModalProps> = ({ patient, onClose }) => {
  const careLine = CARE_LINES.find(c => c.id === patient.careLineId);
  const now = new Date().toLocaleDateString('pt-BR');

  const handlePrint = () => window.print();

  return (
    <div className="fixed inset-0 bg-white z-[100] overflow-y-auto">
      <div className="max-w-4xl mx-auto p-12 print:p-0">
        <div className="flex justify-between items-center mb-12 print:hidden">
          <button onClick={onClose} className="text-slate-500 flex items-center gap-2 font-bold hover:text-slate-800 transition-colors">
            <X size={20} /> Fechar Relatório
          </button>
          <div className="flex gap-4">
            <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all">
              <Printer size={18} /> Imprimir
            </button>
            <button className="flex items-center gap-2 px-6 py-2 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all">
              <Download size={18} /> PDF
            </button>
          </div>
        </div>

        <div id="printable-report" className="space-y-12">
          {/* Header */}
          <div className="flex justify-between items-start border-b-4 border-blue-600 pb-8">
            <div>
              <div className="flex items-center gap-2 text-blue-600 font-black text-2xl mb-2">
                <span className="italic">A</span> ASSEFAZ CARE
              </div>
              <h1 className="text-4xl font-black text-slate-800 uppercase">Relatório de Gestão Clínica</h1>
              <p className="text-slate-500 font-medium">Data de Emissão: {now}</p>
            </div>
            <div className="text-right">
              <div className={`px-4 py-2 rounded-xl text-white font-bold inline-block mb-2 ${
                patient.risk === 'Crítico' ? 'bg-red-600' : 
                patient.risk === 'Alto' ? 'bg-orange-500' : 'bg-blue-600'
              }`}>
                RISCO {patient.risk.toUpperCase()}
              </div>
              <p className="text-sm font-bold text-slate-500">Protocolo: #{patient.id}</p>
            </div>
          </div>

          {/* Dados Pessoais */}
          <section className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-sm font-black text-blue-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                <Activity size={16} /> Informações do Beneficiário
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 font-bold block uppercase">Nome Completo</label>
                  <span className="text-lg font-bold text-slate-800">{patient.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 font-bold block uppercase">Idade</label>
                    <span className="font-bold text-slate-700">{patient.age} anos</span>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 font-bold block uppercase">CID-10 Primário</label>
                    <span className="font-bold text-slate-700">{patient.cid}</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-bold block uppercase">Diagnóstico Referencial</label>
                  <span className="font-bold text-slate-700">{patient.disease}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black text-blue-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                <Shield size={16} /> Linha de Cuidado Ativa
              </h3>
              <div className="bg-slate-50 p-6 rounded-3xl">
                <div className="text-xl font-black text-slate-800 mb-2">{careLine?.name}</div>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{careLine?.description}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Calendar size={14} /> Última interação: {patient.lastContact}
                </div>
              </div>
            </div>
          </section>

          {/* Status do Protocolo */}
          <section>
            <h3 className="text-sm font-black text-blue-600 uppercase mb-6 tracking-tighter flex items-center gap-2">
              <Calendar size={16} /> Adesão ao Protocolo de Exames
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 font-bold text-slate-400 text-xs uppercase">Exame / Procedimento</th>
                  <th className="py-4 font-bold text-slate-400 text-xs uppercase text-center">Periodicidade</th>
                  <th className="py-4 font-bold text-slate-400 text-xs uppercase text-center">Status</th>
                  <th className="py-4 font-bold text-slate-400 text-xs uppercase text-right">Data Realização</th>
                </tr>
              </thead>
              <tbody>
                {patient.exams.map((exam) => (
                  <tr key={exam.id} className="border-b border-slate-100">
                    <td className="py-4 font-bold text-slate-800">{exam.name}</td>
                    <td className="py-4 text-center text-slate-600">{exam.frequency}</td>
                    <td className="py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        exam.status === 'Realizado' ? 'bg-green-100 text-green-700' :
                        exam.status === 'Atrasado' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {exam.status}
                      </span>
                    </td>
                    <td className="py-4 text-right font-medium text-slate-500 italic">{exam.date || '---'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Plano de Ação */}
          <section className="bg-blue-50 p-8 rounded-[40px] border border-blue-100">
            <h3 className="text-sm font-black text-blue-800 uppercase mb-4 tracking-tighter">Orientações e Próximos Passos</h3>
            <div className="space-y-4">
              <p className="text-slate-700 font-medium leading-relaxed">
                Paciente apresenta adesão parcial ao protocolo. É necessário entrar em contato via telefone para agendamento dos exames em atraso: <strong>{patient.exams.filter(e => e.status === 'Atrasado').map(e => e.name).join(', ')}</strong>.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-blue-200">
                  <div className="w-2 h-10 bg-orange-400 rounded-full"></div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Acompanhamento Nutricional <br/><span className="text-sm text-slate-800">Agendar para Dez/2023</span></div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-blue-200">
                  <div className="w-2 h-10 bg-blue-500 rounded-full"></div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Retorno Presencial <br/><span className="text-sm text-slate-800">Dr. Ricardo (Endocrino)</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Signature */}
          <div className="pt-12 flex justify-between items-end border-t border-slate-100 opacity-50">
            <div className="text-[10px] font-bold text-slate-400 uppercase">
              Documento gerado eletronicamente por Assefaz Care BI <br/>
              Chave de Autenticação: 887-AAX-990-2
            </div>
            <div className="w-48 border-t border-slate-800 text-center pt-2 text-[10px] font-bold text-slate-800 uppercase tracking-widest">
              Mariana Santos <br/>
              Gestão de Saúde
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
