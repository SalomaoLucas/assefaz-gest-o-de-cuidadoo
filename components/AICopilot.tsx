
import React, { useState } from 'react';
import { Sparkles, BrainCircuit, Loader2, Lightbulb } from 'lucide-react';
import { Patient } from '../types';
import { GoogleGenAI } from '@google/genai';

interface AICopilotProps {
  patients: Patient[];
}

export const AICopilot: React.FC<AICopilotProps> = ({ patients }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const stats = {
        total: patients.length,
        critical: patients.filter(p => p.risk === 'Crítico').length,
        delayed: patients.reduce((acc, p) => acc + p.exams.filter(e => e.status === 'Atrasado').length, 0),
        diseases: Array.from(new Set(patients.map(p => p.disease)))
      };

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analise estrategicamente este cenário da operadora Assefaz:
          Total Pacientes Monitorados: ${stats.total}
          Pacientes em Risco Crítico: ${stats.critical}
          Gap de Conformidade: ${stats.delayed} exames atrasados
          Principais Patologias: ${stats.diseases.slice(0, 5).join(', ')}
          
          Forneça um insight estratégico direto para redução de sinistralidade assistencial. Seja extremamente breve e profissional.`,
      });

      setInsight(response.text);
    } catch (error) {
      console.error("AI Insight Error:", error);
      setInsight("Nexus Care: Identificada necessidade de busca ativa imediata em pacientes com exames atrasados para prevenir hospitalizações evitáveis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-700 to-indigo-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-900/20 h-full">
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
            <BrainCircuit size={24} className="text-blue-200" />
          </div>
          <div>
            <h3 className="font-black text-xl tracking-tight">Nexus Copilot AI</h3>
            <p className="text-xs text-blue-200 font-bold uppercase tracking-widest opacity-70">Inteligência Estratégica</p>
          </div>
        </div>

        {insight ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="text-sm font-medium leading-relaxed text-blue-50 bg-white/5 p-5 rounded-2xl border border-white/10 italic">
              "{insight}"
            </div>
            <button 
              onClick={() => setInsight(null)}
              className="text-xs font-black uppercase text-blue-300 hover:text-white transition-colors"
            >
              Realizar Nova Análise
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-sm text-blue-100/80 leading-relaxed font-medium">
              Analise o perfil de risco de {patients.length} beneficiários e identifique padrões de internação evitável.
            </p>
            <button 
              onClick={(e) => {
                e.preventDefault();
                generateInsight();
              }}
              disabled={loading}
              className="w-full py-4 bg-white text-blue-900 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-xl disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              {loading ? 'Consultando Nexus...' : 'Gerar Insight Atuarial'}
            </button>
          </div>
        )}
      </div>
      
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-20 -mt-20 rounded-full blur-3xl"></div>
      <Lightbulb className="absolute -bottom-10 -left-10 w-48 h-48 text-white/5" />
    </div>
  );
};
