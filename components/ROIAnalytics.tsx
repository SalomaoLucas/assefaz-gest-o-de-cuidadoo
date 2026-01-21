import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, ShieldCheck, Zap, BrainCircuit, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { MOCK_ROI_DATA } from '../constants';
import { GoogleGenAI } from '@google/genai';

export const ROIAnalytics: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const totalSavings = MOCK_ROI_DATA.reduce((acc, curr) => acc + curr.savings, 0);
  const avgROI = (MOCK_ROI_DATA.reduce((acc, curr) => acc + curr.roi, 0) / MOCK_ROI_DATA.length).toFixed(1);

  const generateFinancialStrategy = async () => {
    setLoading(true);
    try {
      // Fix: Use the API key exclusively from process.env.API_KEY as per coding guidelines.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analise estes dados de performance preventiva da operadora Assefaz:
          Dados Financeiros: ${JSON.stringify(MOCK_ROI_DATA)}
          Total de Economia: R$ ${totalSavings}
          ROI Médio: ${avgROI}x
          
          Crie uma recomendação atuarial curta sobre qual CID ou Linha de Cuidado deve receber maior alocação de recursos no próximo ciclo para otimizar o custo hospitalar.`,
      });
      setAiInsight(response.text);
    } catch (error) {
      console.error("Financial AI Error:", error);
      setAiInsight("Análise BI: O CID I25 (Cardiopatia) mantém o maior ROI da base. Sugerimos expansão do monitoramento cardíaco preventivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-2xl group-hover:scale-110 transition-transform">
              <TrendingUp size={24} />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Custo Evitado Nexus</span>
          </div>
          <div className="text-4xl font-black text-slate-900 tracking-tighter">
            R$ {totalSavings.toLocaleString('pt-BR')}
          </div>
          <p className="text-xs text-slate-400 mt-4 font-bold uppercase tracking-tight">Economia Gerada YTD</p>
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 -mr-16 -mt-16 rounded-full"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ROI Preventivo</span>
          </div>
          <div className="text-4xl font-black text-slate-900 tracking-tighter">
            {avgROI}x
          </div>
          <p className="text-xs text-slate-400 mt-4 font-bold uppercase tracking-tight">Retorno por R$ Investido</p>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 -mr-16 -mt-16 rounded-full"></div>
        </div>

        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group border border-slate-800">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/10 text-blue-400 rounded-2xl">
              <ShieldCheck size={24} />
            </div>
            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Auditoria de Sinistro</span>
          </div>
          <div className="text-4xl font-black text-white tracking-tighter">
            98.7%
          </div>
          <p className="text-xs text-slate-500 mt-4 font-bold uppercase tracking-tight">Conformidade Atuarial</p>
          <BrainCircuit className="absolute -bottom-10 -right-10 w-40 h-40 text-white/5 opacity-20" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Eficiência por Patologia</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Investimento vs. Economia Real</p>
            </div>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ROI_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="cid" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} tickFormatter={(v) => `R$${v/1000}k`} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '20px' }}
                />
                <Bar name="Investimento" dataKey="investment" fill="#3b82f6" radius={[10, 10, 0, 0]} barSize={40} />
                <Bar name="Economia" dataKey="savings" fill="#10b981" radius={[10, 10, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-indigo-700 to-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex-1 flex flex-col justify-between">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                  <BrainCircuit size={28} className="text-blue-200" />
                </div>
                <div>
                  <h3 className="font-black text-xl tracking-tight">BI Atuarial Copilot</h3>
                  <p className="text-[10px] text-blue-300 font-black uppercase tracking-widest">Financial AI Suite</p>
                </div>
              </div>

              {aiInsight ? (
                <div className="space-y-6 animate-in slide-in-from-right-4">
                  <div className="text-sm font-medium leading-relaxed text-indigo-100 bg-white/5 p-6 rounded-[2rem] border border-white/10 italic">
                    "{aiInsight}"
                  </div>
                  <button 
                    onClick={() => setAiInsight(null)}
                    className="flex items-center gap-2 text-xs font-black uppercase text-blue-300 hover:text-white transition-colors"
                  >
                    Gerar Novo Parecer Financeiro <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className="text-sm text-indigo-100/70 leading-relaxed font-medium">
                    Analise a alocação de recursos preventivos e descubra onde a Assefaz pode reduzir a sinistralidade hospitalar de forma mais eficiente.
                  </p>
                  <button 
                    onClick={generateFinancialStrategy}
                    disabled={loading}
                    className="w-full py-5 bg-white text-indigo-900 rounded-3xl font-black text-sm flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-xl"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                    {loading ? 'Consultando Nexus...' : 'Avaliar Projeção ROI'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};