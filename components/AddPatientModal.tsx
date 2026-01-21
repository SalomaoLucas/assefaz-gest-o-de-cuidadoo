
import React, { useState } from 'react';
import { X, Save, UserPlus, Search, ShieldCheck } from 'lucide-react';
import { CareLine, Patient, RiskLevel } from '../types';
import { CARE_LINES } from '../constants';

interface AddPatientModalProps {
  onClose: () => void;
  onSave: (patient: Patient) => void;
}

export const AddPatientModal: React.FC<AddPatientModalProps> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    cid: '',
    phone: '',
    email: '',
    risk: 'Baixo' as RiskLevel
  });

  // Lógica de triagem automática (Mock)
  const getCareLineByCID = (cid: string): string => {
    const code = cid.toUpperCase();
    if (code.startsWith('E1')) return '1'; // Endocrino
    if (code.startsWith('I')) return '2';  // Cardio
    if (code.startsWith('C')) return '3';  // Onco
    if (code.startsWith('F')) return '4';  // Saúde Mental
    return '1'; // Default
  };

  const selectedCareLine = CARE_LINES.find(cl => cl.id === getCareLineByCID(formData.cid));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fixed: Added missing required fields (sex, race, municipality, etc.) to satisfy the Patient interface
    const newPatient: Patient = {
      id: `P${Math.floor(Math.random() * 1000)}`,
      name: formData.name,
      age: parseInt(formData.age),
      sex: 'Masculino', // Default required value
      race: 'Não informada', // Default required value
      municipality: 'Brasília', // Default required value
      neighborhood: 'Distrito Federal', // Default required value
      comorbidities: [], // Default required value
      cid: formData.cid.toUpperCase(),
      disease: selectedCareLine?.name === 'Endocrinologia' ? 'Diabetes Mellitus' : 'Condição Sob Investigação',
      careLineId: getCareLineByCID(formData.cid),
      risk: formData.risk,
      phone: formData.phone,
      email: formData.email,
      lastContact: new Date().toISOString().split('T')[0],
      exams: selectedCareLine?.defaultExams.map(ex => ({
        id: `e${Math.random()}`,
        name: ex.name,
        frequency: ex.frequency,
        status: 'Pendente' as const
      })) || [],
      interactions: [], // Default required value
      instrumentStatus: { // Default required value
        healthLiteracy: 'Pendente',
        nutritionalLiteracy: 'Pendente',
        mentalHealth: 'Pendente',
        socialSupport: 'Pendente',
        engagementPAM: 'Pendente'
      }
    };
    onSave(newPatient);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 text-white rounded-2xl">
              <UserPlus size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Novo Beneficiário</h2>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Triagem e Cadastro Nexus</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Nome Completo</label>
              <input 
                required
                className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Ex: João da Silva"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="col-span-2 md:col-span-1 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">CID-10 Principal</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  required
                  className="w-full pl-11 pr-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Ex: E11.9"
                  value={formData.cid}
                  onChange={e => setFormData({...formData, cid: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Idade</label>
              <input 
                required
                type="number"
                className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Risco Inicial</label>
              <select 
                className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold text-slate-600 focus:ring-2 focus:ring-blue-500"
                value={formData.risk}
                onChange={e => setFormData({...formData, risk: e.target.value as RiskLevel})}
              >
                <option value="Baixo">Baixo</option>
                <option value="Médio">Médio</option>
                <option value="Alto">Alto</option>
                <option value="Crítico">Crítico</option>
              </select>
            </div>
            <div className="space-y-1">
               <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Telefone</label>
               <input 
                required
                className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          {formData.cid && (
            <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center gap-3 mb-2 text-blue-800">
                <ShieldCheck size={20} />
                <span className="font-bold text-sm">Sugestão de Triagem Nexus</span>
              </div>
              <p className="text-sm text-blue-600 font-medium">
                Com base no CID <strong>{formData.cid.toUpperCase()}</strong>, o beneficiário será vinculado à linha de cuidado: <strong>{selectedCareLine?.name}</strong>.
              </p>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-[2] py-4 bg-slate-900 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
            >
              <Save size={20} /> Finalizar Cadastro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
