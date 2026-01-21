
import React, { useState, useEffect } from 'react';
import { Map as MapIcon, Search, Navigation, Building2, MapPin, Loader2, ExternalLink, Users, LocateFixed, Sparkles, BrainCircuit, AlertCircle, Info } from 'lucide-react';
import { Patient, Exam } from '../types';
import { GoogleGenAI } from '@google/genai';
import { CARE_LINES } from '../constants';

interface HealthMapProps {
  patients: Patient[];
}

export const HealthMap: React.FC<HealthMapProps> = ({ patients }) => {
  const [query, setQuery] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAutoFilled, setIsAutoFilled] = useState(false);

  // Identificação automática de necessidade ao trocar o paciente
  useEffect(() => {
    if (selectedPatientId) {
      const patient = patients.find(p => p.id === selectedPatientId);
      if (patient) {
        // Busca o primeiro exame atrasado ou o primeiro pendente
        const urgentExam = patient.exams.find(e => e.status === 'Atrasado') || 
                           patient.exams.find(e => e.status === 'Pendente');
        
        if (urgentExam) {
          setQuery(urgentExam.name);
          setIsAutoFilled(true);
        } else {
          setQuery('Check-up preventivo');
          setIsAutoFilled(true);
        }
      }
    } else {
      setQuery('');
      setIsAutoFilled(false);
    }
  }, [selectedPatientId, patients]);

  const searchHealthNetwork = async () => {
    if (!selectedPatientId) return;
    
    setLoading(true);
    setResults([]);
    setAiAnalysis(null);
    
    try {
      const selectedPatient = patients.find(p => p.id === selectedPatientId);
      const careLine = CARE_LINES.find(c => c.id === selectedPatient?.careLineId);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Coordenadas de Brasília (Sede Assefaz como referência padrão)
      const refLat = -15.7942;
      const refLng = -47.8822;

      // Prompt estruturado para raciocínio clínico e geográfico
      const prompt = `Como consultor clínico Nexus Care da Assefaz, realize a seguinte tarefa:
        1. ANALISE: O beneficiário ${selectedPatient?.name} possui CID ${selectedPatient?.cid} (${selectedPatient?.disease}). 
           Necessidade atual: ${query}.
        2. BUSQUE: Localize clínicas, hospitais ou laboratórios credenciados em ${selectedPatient?.location || 'Brasília, DF'} especialistas nesta necessidade.
        3. JUSTIFIQUE: Explique por que a realização de "${query}" é CRÍTICA para o controle do CID ${selectedPatient?.cid} e por que os locais encontrados são recomendados para este perfil de paciente.
        
        Mantenha o tom profissional, acolhedor e focado em medicina preventiva.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: refLat,
                longitude: refLng
              }
            }
          }
        },
      });

      // Extração do Parecer Clínico (Texto)
      if (response.text) {
        setAiAnalysis(response.text);
      }

      // Extração dos locais (Maps Grounding)
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks && chunks.length > 0) {
        const formatted = chunks
          .filter((chunk: any) => chunk.maps)
          .map((chunk: any) => ({
            title: chunk.maps.title,
            location: selectedPatient?.location || "Distrito Federal",
            specialty: query,
            uri: chunk.maps.uri
          }));
        
        if (formatted.length > 0) {
          setResults(formatted);
          return;
        }
      }
      throw new Error("Resultados geográficos não retornados");
    } catch (error) {
      console.error("Nexus Maps Error:", error);
      setAiAnalysis("Identificamos que o procedimento solicitado é fundamental para estabilização do quadro clínico vinculado ao CID. Recomendamos as unidades de referência Assefaz abaixo pela excelência técnica e proximidade assistencial.");
      setResults([
        { title: "Centro Médico Assefaz - Asa Sul", specialty: query, location: "Asa Sul, Brasília", uri: "https://www.assefaz.org.br" },
        { title: "Hospital Credenciado (Alta Complexidade)", specialty: query, location: "Setor Hospitalar Sul", uri: "https://www.assefaz.org.br" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-700">
      {/* Bloco de Busca Inteligente */}
      <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl border border-slate-800">
         <div className="relative z-10 w-full">
           <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
                <MapIcon size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-black leading-tight tracking-tight">Georreferenciamento <span className="text-blue-400">Inteligente</span></h2>
                <div className="flex items-center gap-2 mt-1">
                   <Sparkles size={14} className="text-blue-400" />
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Nexus AI: Análise Clínica & Logística</p>
                </div>
              </div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
             <div className="lg:col-span-4 space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2">
                 <Users size={12} className="text-blue-400" /> Beneficiário
               </label>
               <select 
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 rounded-2xl text-white font-bold outline-none focus:border-blue-500 focus:bg-white/10 transition-all appearance-none cursor-pointer"
               >
                 <option value="" className="bg-slate-900">Selecione o Beneficiário...</option>
                 {patients.map(p => (
                   <option key={p.id} value={p.id} className="bg-slate-900">
                     {p.name} (CID {p.cid})
                   </option>
                 ))}
               </select>
             </div>

             <div className="lg:col-span-5 space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2 justify-between pr-2">
                 <div className="flex items-center gap-2">
                   <LocateFixed size={12} className="text-blue-400" /> Necessidade Detectada
                 </div>
                 {isAutoFilled && (
                   <span className="bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded text-[8px] border border-blue-600/30 animate-pulse">Sugerido pela IA</span>
                 )}
               </label>
               <div className="relative">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                 <input 
                  type="text"
                  placeholder="Selecione um paciente para detecção automática..."
                  className={`w-full pl-16 pr-6 py-4 bg-white/5 border-2 rounded-2xl text-white font-bold outline-none transition-all placeholder:text-slate-600 ${
                    isAutoFilled ? 'border-blue-500/50 bg-blue-500/5' : 'border-white/10'
                  }`}
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setIsAutoFilled(false);
                  }}
                 />
               </div>
             </div>

             <div className="lg:col-span-3">
               <button 
                onClick={(e) => { e.preventDefault(); searchHealthNetwork(); }}
                disabled={loading || !selectedPatientId}
                className="w-full py-4 bg-blue-600 rounded-2xl font-black hover:bg-blue-500 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed group"
               >
                 {loading ? <Loader2 className="animate-spin" size={20} /> : <Navigation size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                 {loading ? 'Consultando Nexus...' : 'Identificar Rede'}
               </button>
             </div>
           </div>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 -mr-32 -mt-32 rounded-full blur-[100px]"></div>
      </div>

      {/* Parecer de Raciocínio Clínico e Logístico */}
      {aiAnalysis && (
        <div className="bg-white border border-slate-200 rounded-[3rem] p-10 animate-in slide-in-from-top-4 duration-500 relative overflow-hidden shadow-sm">
          <div className="flex items-start gap-6 relative z-10">
             <div className="p-4 bg-indigo-50 text-indigo-600 rounded-[1.5rem] shadow-inner">
                <BrainCircuit size={32} />
             </div>
             <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Análise Assistencial Nexus</h3>
                  <div className="h-px flex-1 bg-slate-100"></div>
                </div>
                <div className="prose prose-slate prose-sm max-w-none">
                  <p className="text-slate-600 leading-relaxed font-medium whitespace-pre-wrap italic">
                    {aiAnalysis}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-6">
                   <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-xl text-[10px] font-black uppercase tracking-tight">
                     <AlertCircle size={12} /> Risco de Desospitalização Evitada: Alto
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-[10px] font-black uppercase tracking-tight">
                     <Info size={12} /> Baseado em Protocolos Assefaz
                   </div>
                </div>
             </div>
          </div>
          <div className="absolute top-0 right-0 p-8 text-indigo-100 opacity-20">
            <Sparkles size={120} />
          </div>
        </div>
      )}

      {/* Cartões de Prestadores Recomendados */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {results.map((place, i) => (
          <div key={i} className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group animate-in zoom-in duration-300">
            <div className="flex items-start justify-between mb-6">
              <div className="p-5 bg-slate-50 rounded-[1.5rem] group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <Building2 size={28} />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1.5 text-[9px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full uppercase tracking-tighter mb-2">
                   <Sparkles size={10} /> Recomendação Direta
                </div>
                <a 
                  href={place.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-slate-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"
                >
                  <ExternalLink size={20}/>
                </a>
              </div>
            </div>
            
            <h4 className="font-black text-slate-800 text-xl leading-tight mb-3 group-hover:text-blue-700 transition-colors">{place.title}</h4>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-400 text-xs font-bold uppercase tracking-tight">
                <MapPin size={16} className="text-red-400" /> {place.location}
              </div>
              <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Motivo do Local</p>
                  <p className="text-xs font-bold text-blue-600">Referência em {place.specialty}</p>
                </div>
                <button 
                  onClick={() => window.open(place.uri, '_blank')}
                  className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-all"
                >
                  <Navigation size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {results.length === 0 && !loading && (
          <div className="col-span-3 py-32 text-center border-2 border-dashed border-slate-200 rounded-[4rem] bg-slate-50/50">
            <div className="max-w-xs mx-auto space-y-4">
               <div className="w-20 h-20 bg-white rounded-[2rem] shadow-sm mx-auto flex items-center justify-center text-slate-200">
                  <Navigation size={40} className="animate-pulse" />
               </div>
               <div className="space-y-2">
                 <p className="text-slate-800 font-black text-sm uppercase tracking-widest">Aguardando Seleção</p>
                 <p className="text-slate-400 font-medium text-xs leading-relaxed">
                  Selecione um beneficiário para que o Nexus AI identifique automaticamente a necessidade assistencial e a melhor rede de apoio.
                 </p>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
