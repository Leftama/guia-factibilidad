/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Rocket, 
  ShieldCheck, 
  Users, 
  Cpu, 
  Briefcase, 
  Scale, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Zap, 
  Info,
  ChevronRight,
  Database,
  Globe,
  Calculator,
  Layout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Tab = 'foundations' | 'pillars' | 'tools' | 'cases' | 'lab';

interface MatrixCriteria {
  id: string;
  label: string;
  value: number; // 1, 2, 3
  category: 'técnica' | 'organizacional' | 'legal';
}

// --- Data ---
const INITIAL_CRITERIA: MatrixCriteria[] = [
  { id: 't1', label: 'Disponibilidad de Hardware/Infraestructura', value: 2, category: 'técnica' },
  { id: 't2', label: 'Capacidad del Equipo de TI', value: 2, category: 'técnica' },
  { id: 'o1', label: 'Alineación con la Cultura Organizacional', value: 2, category: 'organizacional' },
  { id: 'o2', label: 'Soporte de la Alta Gerencia', value: 2, category: 'organizacional' },
  { id: 'l1', label: 'Cumplimiento de Protección de Datos', value: 2, category: 'legal' },
  { id: 'l2', label: 'Derechos de Propiedad Intelectual', value: 2, category: 'legal' },
];

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    question: "¿Se cuenta con el personal técnico calificado o es necesario contratar externamente?",
    options: [
      { text: "Equipo interno experto", value: 3 },
      { text: "Equipo capaz pero requiere capacitación", value: 2 },
      { text: "Dependencia total de contratación externa", value: 1 }
    ]
  },
  {
    id: 2,
    question: "¿Existe un marco jurídico claro para el tratamiento de datos en el país de operación?",
    options: [
      { text: "Marco robusto y cumplido", value: 3 },
      { text: "Marco existente pero ambiguo", value: 2 },
      { text: "Sin regulaciones claras", value: 1 }
    ]
  },
  {
    id: 3,
    question: "¿La estructura de la empresa soporta metodologías ágiles de desarrollo?",
    options: [
      { text: "Totalmente alineada", value: 3 },
      { text: "Estructura burocrática flexible", value: 2 },
      { text: "Muy rígida / Jerárquica", value: 1 }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('foundations');
  const [matrixState, setMatrixState] = useState<MatrixCriteria[]>(INITIAL_CRITERIA);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  // --- Handlers ---
  const startDiagnostic = () => {
    setActiveTab('lab');
    setShowResults(false);
    setQuizAnswers({});
  };

  const updateMatrix = (id: string, newVal: number) => {
    setMatrixState(prev => prev.map(c => c.id === id ? { ...c, value: newVal } : c));
  };

  const matrixScore = useMemo(() => {
    const total = matrixState.reduce((acc, curr) => acc + curr.value, 0);
    const max = matrixState.length * 3;
    return (total / max) * 100;
  }, [matrixState]);

  const quizResult = useMemo(() => {
    const scored = Object.values(quizAnswers).reduce((a, b) => a + b, 0);
    const totalPossible = ASSESSMENT_QUESTIONS.length * 3;
    return (scored / totalPossible) * 100;
  }, [quizAnswers]);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-accent/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-electric rounded-lg flex items-center justify-center">
              <Zap className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Feasibility<span className="text-brand-neon">Pro</span></span>
          </div>
          
          <div className="hidden md:flex gap-8">
            <NavLink active={activeTab === 'foundations'} onClick={() => setActiveTab('foundations')}>Fundamentos</NavLink>
            <NavLink active={activeTab === 'pillars'} onClick={() => setActiveTab('pillars')}>Los 3 Pilares</NavLink>
            <NavLink active={activeTab === 'tools'} onClick={() => setActiveTab('tools')}>Herramientas</NavLink>
            <NavLink active={activeTab === 'cases'} onClick={() => setActiveTab('cases')}>Laboratorio</NavLink>
            <NavLink active={activeTab === 'lab'} onClick={() => setActiveTab('lab')}>Auto-Evaluación</NavLink>
          </div>

          <button 
            onClick={startDiagnostic}
            className="hidden sm:block px-4 py-2 bg-brand-accent hover:bg-brand-electric text-white text-sm font-semibold rounded-full transition-all electric-shadow"
          >
            Iniciar Diagnóstico
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {activeTab === 'foundations' && (
            <motion.section 
              key="foundations"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="max-w-3xl">
                <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                  Evaluación de Factibilidad: <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric to-brand-neon">
                    Del Sueño a la Ejecución
                  </span>
                </h1>
                <p className="text-lg text-slate-400">
                  Todo gran proyecto de software comienza con una idea audaz, pero su supervivencia depende de un análisis riguroso. 
                  En esta guía aprenderás a diferenciar entre lo que es "posible" y lo que es "viable".
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <FoundationCard 
                  icon={<Scale className="text-brand-electric" />}
                  title="Factibilidad vs Viabilidad"
                  description="La factibilidad es la capacidad para realizar la tarea con los recursos actuales (técnicos, legales, organizacionales), mientras que la viabilidad es la capacidad de sostenerse económicamente en el tiempo."
                  accent="electric"
                />
                <FoundationCard 
                  icon={<Rocket className="text-brand-neon" />}
                  title="El Ciclo de Vida del Análisis"
                  description="El proceso no es lineal. Evoluciona de una idea 'en servilleta' hacia el perfil, luego a la pre-factibilidad y finalmente a la factibilidad formal antes de escribir la primera línea de código."
                  accent="neon"
                />
              </div>

              <div className="bg-brand-surface border border-slate-700/50 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Info className="text-brand-accent w-6 h-6" />
                  <h3 className="text-2xl font-bold">Conceptos Críticos</h3>
                </div>
                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    { label: 'Perfil', text: 'Análisis preliminar de la idea.' },
                    { label: 'Pre-factibilidad', text: 'Evaluación de alternativas razonables.' },
                    { label: 'Factibilidad', text: 'Análisis profundo de la opción seleccionada.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                      <span className="text-brand-neon font-bold block mb-2">{item.label}</span>
                      <p className="text-sm text-slate-400">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {activeTab === 'pillars' && (
            <motion.section 
              key="pillars"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-10"
            >
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-4xl font-bold mb-4">Los Tres Pilares de la Decisión</h2>
                <p className="text-slate-400">Para que un proyecto sea exitoso, debe balancear perfectamente estos tres dominios críticos.</p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <PillarCard 
                  icon={<Cpu />}
                  title="Factibilidad Técnica"
                  color="blue"
                  list={[
                    "Disponibilidad de infraestructura (Nube, On-premise)",
                    "Personal con habilidades específicas",
                    "Compatibilidad de stack tecnológico",
                    "Escalabilidad y rendimiento esperado"
                  ]}
                />
                <PillarCard 
                  icon={<Users />}
                  title="Factibilidad Organizacional"
                  color="green"
                  list={[
                    "Estructura (Matricial, Funcional o Proyectos)",
                    "Cultura vs Cambio Tecnológico",
                    "Soporte de stakeholders clave",
                    "Impacto en los procesos operativos"
                  ]}
                />
                <PillarCard 
                  icon={<ShieldCheck />}
                  title="Factibilidad Legal"
                  color="purple"
                  list={[
                    "Protección de datos (GDPR / Leyes locales)",
                    "Leyes de propiedad intelectual",
                    "Licenciamiento de software de terceros",
                    "Marco constitucional de la sociedad"
                  ]}
                />
              </div>
            </motion.section>
          )}

          {activeTab === 'tools' && (
            <motion.section 
              key="tools"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-12"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Interactive Matrix */}
                <div className="glass rounded-3xl p-8 border-brand-accent/20">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold flex items-center gap-2">
                        <Calculator className="text-brand-accent" />
                        Matriz de Factibilidad
                      </h3>
                      <p className="text-sm text-slate-400">Evalúa tus criterios para ver el estado del proyecto.</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-mono font-bold text-brand-neon">{Math.round(matrixScore)}%</span>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Readiness</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {matrixState.map((item) => (
                      <div key={item.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">{item.label}</span>
                          <span className={`font-bold ${
                            item.value === 3 ? 'text-brand-neon' : 
                            item.value === 2 ? 'text-yellow-400' : 'text-red-400'
                          }`}>
                            {item.value === 3 ? 'Fortaleza' : item.value === 2 ? 'Moderado' : 'Debilidad'}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          {[1, 2, 3].map((val) => (
                            <button
                              key={val}
                              onClick={() => updateMatrix(item.id, val as 1|2|3)}
                              className={`flex-1 h-3 rounded-full transition-all ${
                                item.value >= val 
                                  ? (val === 1 ? 'bg-red-500' : val === 2 ? 'bg-yellow-500' : 'bg-brand-neon')
                                  : 'bg-slate-700/50'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-700/50">
                    <div className="p-4 rounded-xl bg-brand-accent/10 border border-brand-accent/20">
                      <p className="text-xs text-brand-accent leading-relaxed">
                        <strong className="block mb-1 italic">Recomendación Pro:</strong>
                        {matrixScore > 80 
                          ? "Tu proyecto muestra fundamentos sólidos. Procede a la etapa de Factibilidad Crítica."
                          : matrixScore > 50 
                          ? "Existen brechas importantes. Reevalúa los puntos en amarillo antes de invertir recursos."
                          : "Advertencia: Alta probabilidad de fallo. Considera pivotar o mitigar riesgos técnicos/legales inmediatos."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Impact Matrix Explanation */}
                <div className="space-y-8">
                  <h3 className="text-3xl font-bold">Matriz de Impacto</h3>
                  <p className="text-slate-400">No todos los proyectos valen el mismo esfuerzo. Usa esta matriz para priorizar tus iniciativas.</p>
                  
                  <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative">
                    <div className="absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-bold text-slate-500 uppercase tracking-widest">Impacto</div>
                    <div className="absolute bottom--10 left-1/2 -translate-x-1/2 text-sm font-bold text-slate-500 uppercase tracking-widest">Dificultad</div>
                    
                    <ImpactZone 
                      label="Ganancias Rápidas" 
                      color="bg-brand-neon/20 border-brand-neon"
                      desc="Alto Impacto / Fácil"
                      icon={<Zap className="text-brand-neon" />}
                    />
                    <ImpactZone 
                      label="Proyectos Estratégicos" 
                      color="bg-brand-electric/20 border-brand-electric"
                      desc="Alto Impacto / Difícil"
                      icon={<TrendingUp className="text-brand-electric" />}
                    />
                    <ImpactZone 
                      label="Considerar después" 
                      color="bg-slate-800 border-slate-700"
                      desc="Bajo Impacto / Fácil"
                    />
                    <ImpactZone 
                      label="Sumideros de Recursos" 
                      color="bg-red-900/20 border-red-500/30"
                      desc="Bajo Impacto / Difícil"
                      icon={<AlertTriangle className="text-red-500" />}
                    />
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {activeTab === 'cases' && (
            <motion.section 
              key="cases"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-12"
            >
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-4">Laboratorio de Casos Reales</h2>
                <p className="text-slate-400 italic">La teoría se confirma con la práctica. Analiza estos escenarios para entender los límites del desarrollo.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <CaseCard 
                  title="El Caso Silk Road"
                  tag="Fallo Legal y Ético"
                  description="Un marketplace innovador con arquitectura distribuida impecable. Sin embargo, su factibilidad legal era inexistente."
                  impact="El desprecio por la legalidad llevó al desmantelamiento total y cadena perpetua para el fundador, demostrando que la innovación técnica no rescata un proyecto fuera de la ley."
                  icon={<ShieldCheck className="text-red-500" />}
                />
                <CaseCard 
                  title="Minería de Criptomonedas"
                  tag="Pre-factibilidad Crítica"
                  description="Transformando una idea embrionaria de inversión en un proyecto sólido mediante el análisis de costos energéticos."
                  impact="El estudio de pre-factibilidad en este sector evita el 'Desastre de Capex' al modelar la dificultad de red contra la tasa de hash y el costo del KWH."
                  icon={<Database className="text-brand-electric" />}
                />
              </div>
            </motion.section>
          )}

          {activeTab === 'lab' && (
            <motion.section 
              key="lab"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="max-w-3xl mx-auto"
            >
              {!showResults ? (
                <div className="glass rounded-3xl p-10 border-white/5 space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-4xl font-bold">Cuestionario de Auto-Evaluación</h2>
                    <p className="text-slate-400">Responde estas preguntas activadoras para obtener tu reporte de preparación.</p>
                  </div>

                  <div className="space-y-10">
                    {ASSESSMENT_QUESTIONS.map((q) => (
                      <div key={q.id} className="space-y-4">
                        <h4 className="text-lg font-semibold text-slate-200">{q.question}</h4>
                        <div className="grid gap-3">
                          {q.options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: opt.value }))}
                              className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between group ${
                                quizAnswers[q.id] === opt.value 
                                  ? 'bg-brand-accent/20 border-brand-accent text-white' 
                                  : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                              }`}
                            >
                              <span>{opt.text}</span>
                              {quizAnswers[q.id] === opt.value && <CheckCircle2 className="w-5 h-5 text-brand-neon" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 text-center">
                    <button 
                      disabled={Object.keys(quizAnswers).length < ASSESSMENT_QUESTIONS.length}
                      onClick={() => setShowResults(true)}
                      className="px-10 py-4 bg-brand-neon hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed text-brand-bg font-bold rounded-2xl transition-all neon-shadow"
                    >
                      Generar Resumen Final
                    </button>
                  </div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-3xl p-10 border-brand-neon/30 space-y-8 text-center"
                >
                  <div className="inline-flex p-4 bg-brand-neon/10 rounded-full mb-4">
                    <CheckCircle2 className="w-12 h-12 text-brand-neon" />
                  </div>
                  <h2 className="text-4xl font-bold">Diagnóstico Completado</h2>
                  <div className="text-6xl font-mono font-black text-brand-neon">
                    {Math.round(quizResult)}%
                  </div>
                  <p className="text-slate-400 max-w-md mx-auto">
                    Tu proyecto tiene una base de preparación del <span className="text-white font-bold">{Math.round(quizResult)}%</span>. 
                    {quizResult > 70 
                      ? " Estás listo para proceder a la Fase de Diseño Técnico Formal." 
                      : " Se recomienda una revisión profunda de los pilares de riesgo antes de avanzar."}
                  </p>
                  
                  <div className="grid gap-4 mt-8">
                    <button 
                      onClick={() => { setShowResults(false); setQuizAnswers({}); }}
                      className="text-brand-accent hover:underline text-sm font-medium"
                    >
                      Reiniciar Evaluación
                    </button>
                    <div className="text-xs text-slate-500 italic">
                      Sus respuestas han sido procesadas para generar este indicador de salud del proyecto.
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-12 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Zap className="text-brand-neon w-5 h-5" />
            <span className="font-bold text-slate-400">Guía de Factibilidad v1.0</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 FeasibilityPro - Consultoría en Negocios Tecnológicos</p>
          <div className="flex gap-6">
            <FooterIcon icon={<Globe />} />
            <FooterIcon icon={<ShieldCheck />} />
            <FooterIcon icon={<Database />} />
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Subcomponents ---

function NavLink({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm font-medium transition-all relative ${active ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-200'}`}
    >
      {children}
      {active && <motion.div layoutId="nav-pill" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-accent rounded-full" />}
    </button>
  );
}

function FoundationCard({ icon, title, description, accent }: { icon: React.ReactNode, title: string, description: string, accent: 'electric' | 'neon' }) {
  return (
    <div className={`p-8 rounded-3xl border border-slate-700/50 bg-brand-surface/40 hover:bg-brand-surface/60 transition-all ${accent === 'neon' ? 'hover:border-brand-neon/30' : 'hover:border-brand-electric/30'}`}>
      <div className="mb-4 inline-block p-3 rounded-2xl bg-slate-800 shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PillarCard({ icon, title, color, list }: { icon: React.ReactNode, title: string, color: string, list: string[] }) {
  const colorMap: any = {
    blue: 'border-brand-electric/30 text-brand-electric bg-brand-electric/5',
    green: 'border-brand-neon/30 text-brand-neon bg-brand-neon/5',
    purple: 'border-purple-500/30 text-purple-400 bg-purple-500/5',
  };

  return (
    <div className={`p-6 rounded-2xl border ${colorMap[color]} space-y-6`}>
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-slate-900/50">{icon}</div>
        <h4 className="font-bold text-lg text-white">{title}</h4>
      </div>
      <ul className="space-y-3">
        {list.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-400">
            <ChevronRight className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ImpactZone({ label, color, desc, icon }: { label: string; color: string; desc: string; icon?: React.ReactNode }) {
  return (
    <div className={`relative p-4 rounded-xl border flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02] cursor-default ${color}`}>
      <div className="mb-2">{icon}</div>
      <span className="text-sm font-bold text-white mb-1">{label}</span>
      <span className="text-[10px] uppercase tracking-tighter text-slate-400 leading-tight">{desc}</span>
    </div>
  );
}

function CaseCard({ title, tag, description, impact, icon }: { title: string, tag: string, description: string, impact: string, icon: React.ReactNode }) {
  return (
    <div className="glass rounded-3xl p-8 space-y-6 border-white/5 hover:border-slate-600 transition-all">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">{tag}</span>
          <h4 className="text-2xl font-bold">{title}</h4>
        </div>
        <div className="p-3 bg-slate-800 rounded-2xl">{icon}</div>
      </div>
      <p className="text-slate-400 text-sm">{description}</p>
      <div className="p-4 bg-slate-900/50 rounded-xl border-l-2 border-brand-neon">
        <h5 className="text-xs font-bold text-brand-neon mb-1 uppercase tracking-wide">Lección Crítica</h5>
        <p className="text-xs text-slate-300 leading-relaxed italic">{impact}</p>
      </div>
    </div>
  );
}

function FooterIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">
      {icon}
    </div>
  );
}
