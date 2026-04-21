import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function About() {
  const [activeValue, setActiveValue] = useState<number | null>(null);

  const values = [
    { title: "Precisión Técnica", desc: "Cada cálculo lumínico es ejecutado con rigor de ingeniería alemana-japonesa." },
    { title: "Obsesión por el Detalle", desc: "No existen los elementos secundarios. Cada sombra y reflexión es intencional." },
    { title: "Innovación Radical", desc: "Utilizamos tecnología de punta y automatización invisible para crear futuro hoy." },
    { title: "Impacto Sensorial", desc: "Diseñamos para el sistema nervioso, no solo para la vista." },
  ];

  return (
    <div className="bg-black pt-32 min-h-screen">
      {/* Intro Potente */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-mono uppercase tracking-[1em] text-purple-500 mb-20 block italic"
          >
            Filuxophy
          </motion.h2>
          <h3 className="text-3xl md:text-6xl font-light tracking-tighter leading-[1.2] text-white/90 mb-32 max-w-5xl italic">
            "Diseñamos experiencias que redefinen lo posible. Por más de 5 años nuestra obsesión por la vanguardia técnica nos ha permitido crear atmósferas sensoriales fuera de serie."
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-baseline">
            <div className="space-y-12">
              <div className="border-l border-purple-500/20 pl-12">
                <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-6 font-bold">Nuestra Historia</h4>
                <p className="text-gray-400 font-light text-xl leading-relaxed">
                  Lux Studio nace de la intersección entre la arquitectura, la ingeniería y el arte digital. Somos un laboratorio de experiencias que redefine cómo el ser humano habita los espacios a través de la luz.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
              <div className="p-8 bg-[#050505] border border-purple-500/10 hover:border-purple-500/30 transition-colors">
                 <h5 className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 font-bold">Misión</h5>
                 <p className="text-gray-500 text-sm font-light">Diseñar atmósferas que trasciendan lo visual para tocar lo espiritual mediante alta vanguardia.</p>
              </div>
              <div className="p-8 bg-[#050505] border border-purple-500/10 hover:border-purple-500/30 transition-colors">
                 <h5 className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 font-bold">Visión</h5>
                 <p className="text-gray-500 text-sm font-light">Ser el referente mundial en la intersección de luz, arte y tecnología, proyectando el futuro del diseño.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Interactivos (Expansibles con +) - Plan Mon Palette Página 5 */}
      <section className="py-48 px-6 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.8em] text-gray-600 mb-24 text-center">Nuestros Valores</h2>
          <div className="divide-y divide-white/5">
            {values.map((v, i) => (
              <div key={i} className="py-12">
                <button 
                  className="w-full flex justify-between items-center text-left group"
                  onClick={() => setActiveValue(activeValue === i ? null : i)}
                >
                  <span className="text-2xl md:text-4xl font-light tracking-tight group-hover:pl-4 transition-all duration-500">{v.title}</span>
                  {activeValue === i ? <Minus className="w-6 h-6 text-white/30" /> : <Plus className="w-6 h-6 text-white/30" />}
                </button>
                <AnimatePresence>
                  {activeValue === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-8 text-gray-500 font-light text-lg max-w-2xl leading-relaxed">
                        {v.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vista Previa Instagram Feed */}
      <section className="py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-24">
             <div>
                <h2 className="text-[10px] font-mono uppercase tracking-widest text-gray-600 mb-4">Instagram</h2>
                <h3 className="text-4xl font-light tracking-tighter">@luxstudio__</h3>
             </div>
             <a href="https://www.instagram.com/luxstudio__/" target="_blank" className="text-[10px] font-mono uppercase border-b border-white/20 pb-2">Seguir —</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               "https://luxstudio.com.mx/img/servicio6/imagen2.jpg",
               "https://luxstudio.com.mx/img/servicio6/imagen3.jpg",
               "https://luxstudio.com.mx/img/servicio6/imagen4.jpg",
               "https://luxstudio.com.mx/img/inicio_servicio4.jpg"
             ].map((img, i) => (
               <div key={i} className="aspect-square bg-white/5 grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
                  <img src={img} alt="Insta" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
