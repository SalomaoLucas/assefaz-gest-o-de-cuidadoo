
import React, { useState } from 'react';
import { CareLine, CareLineExam } from '../types';
import { X, Plus, Trash2, Save, Activity, Clock, Edit3, AlignLeft } from 'lucide-react';

interface ProtocolManagementModalProps {
  careLine: CareLine;
  onClose: () => void;
  onSave: (updatedCareLine: CareLine) => void;
}

export const ProtocolManagementModal: React.FC<ProtocolManagementModalProps> = ({ careLine, onClose, onSave }) => {
  const [name, setName] = useState(careLine.name);
  const [description, setDescription] = useState(careLine.description);
  const [exams, setExams] = useState<CareLineExam[]>(careLine.defaultExams);
  const [newExamName, setNewExamName] = useState('');
  const [newExamFreq, setNewExamFreq] = useState('Trimestral');

  const handleAddExam = () => {
    if (!newExamName) return;
    const newExam: CareLineExam = {
      id: Math.random().toString(36).substr(2, 9),
      name: newExamName,
      frequency: newExamFreq
    };
    setExams([...exams, newExam]);
    setNewExamName('');
  };

  const handleRemoveExam = (id: string) => {
    setExams(exams.filter(e => e.id !== id));
  };

  const handleSave = () => {
    onSave({ 
      ...careLine, 
      name, 
      description, 
      defaultExams: exams 
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        <div className={`p-10 ${careLine.color} text-white flex justify-between items-center relative overflow-hidden`}>
          <div className="relative z-10 flex items-center gap-5">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center">
              <Activity size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Editor de Protocolo CID</h2>
              <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Configuração de Linha de Cuidado</p>
            </div>
          </div>
          <button onClick={onClose} className="relative z-10 p-3 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 -mr-20 -mt-20 rounded-full blur-3xl"></div>
        </div>

        <div className="p-10 overflow-y-auto custom-scrollbar space-y-10">
          {/* Edição de Informações Básicas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2">
                <Edit3 size={12} /> Nome da Linha
              </label>
              <input 
                type="text"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl font-bold text-slate-800 focus:border-blue-500 focus:bg-white transition-all outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2">
                <AlignLeft size={12} /> Descrição Estratégica
              </label>
              <input 
                type="text"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl font-bold text-slate-800 focus:border-blue-500 focus:bg-white transition-all outline-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-10">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Procedimentos Obrigatórios do Protocolo</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {exams.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-[2rem] group hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl text-blue-600 shadow-sm">
                      <Clock size={18} />
                    </div>
                    <div>
                      <div className="font-black text-slate-800 text-sm leading-tight">{exam.name}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase mt-1">{exam.frequency}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleRemoveExam(exam.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-blue-50/50 p-8 rounded-[2.5rem] border border-blue-100">
              <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Plus size={16} /> Adicionar Novo Requisito
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input 
                  type="text" 
                  placeholder="Nome do exame..."
                  className="w-full px-5 py-3 rounded-2xl border-none bg-white text-sm font-bold shadow-sm focus:ring-2 focus:ring-blue-500"
                  value={newExamName}
                  onChange={(e) => setNewExamName(e.target.value)}
                />
                <select 
                  className="w-full px-5 py-3 rounded-2xl border-none bg-white text-sm font-bold shadow-sm focus:ring-2 focus:ring-blue-500"
                  value={newExamFreq}
                  onChange={(e) => setNewExamFreq(e.target.value)}
                >
                  <option>Semanal</option>
                  <option>Mensal</option>
                  <option>Trimestral</option>
                  <option>Semestral</option>
                  <option>Anual</option>
                </select>
              </div>
              <button 
                onClick={handleAddExam}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg"
              >
                Incluir no Protocolo
              </button>
            </div>
          </div>
        </div>

        <div className="p-10 border-t border-slate-100 flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-slate-50 rounded-2xl transition-all"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSave}
            className="flex-[2] py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl"
          >
            <Save size={20} /> Salvar Alterações na Assefaz
          </button>
        </div>
      </div>
    </div>
  );
};
