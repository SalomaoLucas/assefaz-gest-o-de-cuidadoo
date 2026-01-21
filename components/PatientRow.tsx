
import React from 'react';
import { Patient, RiskLevel } from '../types';
import { Phone, MessageSquare, ExternalLink, AlertCircle, Clock } from 'lucide-react';

interface PatientRowProps {
  patient: Patient;
  careLineColor: string;
  onSelect: (patient: Patient) => void;
}

const RiskBadge: React.FC<{ risk: RiskLevel }> = ({ risk }) => {
  const colors = {
    Baixo: 'bg-green-100 text-green-700 border-green-200',
    Médio: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Alto: 'bg-orange-100 text-orange-700 border-orange-200',
    Crítico: 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${colors[risk]}`}>
      {risk}
    </span>
  );
};

export const PatientRow: React.FC<PatientRowProps> = ({ patient, careLineColor, onSelect }) => {
  return (
    <div 
      className="group bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer mb-3"
      onClick={() => onSelect(patient)}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-2 h-12 rounded-full ${careLineColor}`}></div>
          <div>
            <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{patient.name}</h3>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="font-medium">CID: {patient.cid}</span>
              <span>•</span>
              <span>{patient.disease}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase text-slate-400 font-bold mb-1">Risco</span>
            <RiskBadge risk={patient.risk} />
          </div>
          
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-slate-400 font-bold mb-1">Status Exames</span>
            <div className="flex gap-1">
              {patient.exams.some(e => e.status === 'Atrasado') && (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
              {patient.exams.every(e => e.status === 'Realizado') ? (
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">OK</span>
                </div>
              ) : (
                <Clock className="w-5 h-5 text-yellow-500" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button 
              className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
              title="Ligar"
              onClick={() => window.open(`tel:${patient.phone}`)}
            >
              <Phone size={18} />
            </button>
            <button 
              className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              title="WhatsApp"
              onClick={() => window.open(`https://wa.me/${patient.phone.replace(/\D/g,'')}`)}
            >
              <MessageSquare size={18} />
            </button>
            <button 
              className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-600 hover:text-white transition-colors"
              title="Ver Prontuário"
              onClick={() => onSelect(patient)}
            >
              <ExternalLink size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
