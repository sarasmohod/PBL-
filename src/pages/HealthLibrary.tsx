import { useState } from 'react';
import { Search, HeartPulse, Brain, Bone, Eye, Stethoscope, Baby, Pill, AlertTriangle, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RICH_DISEASES } from '../lib/mockData';
import { cn } from '../lib/utils';

export function HealthLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<typeof RICH_DISEASES[0] | null>(null);

  const filteredDiseases = RICH_DISEASES.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans pb-20 relative">
      {/* Header Section */}
      <div className="bg-[#0f4c5c] pt-16 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl mix-blend-overlay"></div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-black text-white mb-4">Health Condition A-Z Index</h1>
          <p className="text-[#e2e8f0] text-lg max-w-2xl mb-10 font-medium leading-relaxed">
            Expert-reviewed disease information, symptoms, causes, and active treatments — all in one accessible directory.
          </p>

          <div className="relative max-w-3xl">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search diseases or specific symptoms..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-full py-5 pl-16 pr-6 text-lg font-semibold text-slate-800 focus:outline-none shadow-lg focus:ring-4 focus:ring-emerald-500/20"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredDiseases.map(disease => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={disease.name}
                onClick={() => setSelectedDisease(disease)}
                className="bg-white rounded-[2rem] p-8 overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col group cursor-pointer relative"
              >
                <div className="absolute top-4 right-4 text-slate-200 group-hover:text-emerald-100 transition-colors">
                  <ActivityIcon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors leading-tight">
                  {disease.name}
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed flex-1 line-clamp-3">
                  {disease.desc}
                </p>
                <div className="mt-6 flex items-center text-emerald-600 font-bold text-sm tracking-wide uppercase gap-2 group-hover:gap-3 transition-all">
                   View Extensive Details <ArrowRight className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredDiseases.length === 0 && (
             <div className="col-span-full py-20 text-center text-slate-500 font-bold text-lg">
                No articles or conditions found matching your criteria.
             </div>
          )}
        </div>
      </div>

      {/* Detail Modal Overlay */}
      <AnimatePresence>
        {selectedDisease && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm p-4 md:p-10 flex items-center justify-center"
             onClick={() => setSelectedDisease(null)}
           >
              <motion.div 
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="bg-white rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                 <div className="sticky top-0 right-0 p-4 flex justify-end z-10 bg-gradient-to-b from-white via-white to-transparent">
                   <button onClick={() => setSelectedDisease(null)} className="h-12 w-12 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors">
                      <X className="h-6 w-6" />
                   </button>
                 </div>
                 
                 <div className="px-8 md:px-16 pb-16 -mt-8">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">{selectedDisease.name}</h2>
                    <p className="text-xl text-slate-600 font-medium leading-relaxed mb-12">
                       {selectedDisease.desc}
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                       <div className="bg-amber-50 border border-amber-100 rounded-[2rem] p-8 shadow-sm">
                          <h4 className="flex items-center gap-2 text-xl font-black text-amber-900 mb-6">
                            <AlertTriangle className="h-6 w-6 text-amber-500" /> Symptoms
                          </h4>
                          <ul className="space-y-4">
                            {selectedDisease.symptoms.map((s,i) => (
                              <li key={i} className="flex gap-3 text-amber-800 font-medium">
                                <div className="h-2 w-2 rounded-full bg-amber-400 mt-2 shrink-0"></div> {s}
                              </li>
                            ))}
                          </ul>
                       </div>

                       <div className="bg-rose-50 border border-rose-100 rounded-[2rem] p-8 shadow-sm">
                          <h4 className="flex items-center gap-2 text-xl font-black text-rose-900 mb-6">
                            <ActivityIconSolid className="h-6 w-6 text-rose-500" /> Causes
                          </h4>
                          <ul className="space-y-4">
                            {selectedDisease.causes.map((c,i) => (
                              <li key={i} className="flex gap-3 text-rose-800 font-medium">
                                <div className="h-2 w-2 rounded-full bg-rose-400 mt-2 shrink-0"></div> {c}
                              </li>
                            ))}
                          </ul>
                       </div>

                       <div className="bg-emerald-50 border border-emerald-100 rounded-[2rem] p-8 shadow-sm">
                          <h4 className="flex items-center gap-2 text-xl font-black text-emerald-900 mb-6">
                            <Pill className="h-6 w-6 text-emerald-500" /> Management
                          </h4>
                          <ul className="space-y-4">
                            {selectedDisease.treatments.map((t,i) => (
                              <li key={i} className="flex gap-3 text-emerald-800 font-medium">
                                <div className="h-2 w-2 rounded-full bg-emerald-400 mt-2 shrink-0"></div> {t}
                              </li>
                            ))}
                          </ul>
                       </div>
                    </div>
                 </div>
              </motion.div>
           </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function ActivityIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-20"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  )
}
function ActivityIconSolid(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  )
}
