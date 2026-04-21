import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Plus, Minus, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { LuxLogo } from "../components/Layout";

export default function Home() {
  const [activeValue, setActiveValue] = useState<number | null>(null);

  const services_preview = [
    { title: "Corporate", desc: "Diseño lumínico técnico para entornos de alta productividad y branding.", img: "https://luxstudio.com.mx/img/inicio_servicio1.jpg", link: "/servicios/corporate" },
    { title: "Social", desc: "Atmósferas vibrantes para lanzamientos, galas y eventos exclusivos.", img: "https://luxstudio.com.mx/img/inicio_servicio2.jpg", link: "/servicios/social" },
    { title: "DJ Booths & Stages", desc: "Estructuras lumínicas de alto impacto para escenarios de clase mundial.", img: "https://luxstudio.com.mx/img/inicio_servicio3.jpg", link: "/servicios/dj-booths" },
  ];

  const values = [
    { title: "Precisión Técnica", desc: "Cada cálculo lumínico es ejecutado con rigor de ingeniería alemana-japonesa." },
    { title: "Obsesión por el Detalle", desc: "No existen los elementos secundarios. Cada sombra y reflexión es intencional." },
    { title: "Innovación Radical", desc: "Utilizamos tecnología de punta y automatización invisible para crear futuro hoy." },
    { title: "Impacto Sensorial", desc: "Diseñamos para el sistema nervioso, no solo para la vista." },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* SECCIÓN INICIAL: Hero con Video Real - Impacto Total */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://luxstudio.com.mx/img/inicio_portada.mp4" type="video/mp4" />
          </video>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative z-20 flex flex-col items-center text-center px-6"
        >
          <div className="relative mb-24 scale-150 md:scale-[3] flex flex-col items-center">
            <LuxLogo className="h-12 md:h-16" />
            {/* Ambient Aura */}
            <div className="absolute inset-0 bg-purple-500/10 blur-[60px] rounded-full -z-10"></div>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-4xl md:text-8xl font-display font-bold tracking-tight mb-8 uppercase text-white leading-tight"
          >
            EXPERIENCIAS <br />
            <span className="text-purple-500 italic drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">SENSORIALES</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col items-center gap-12"
          >
            <p className="text-[10px] md:text-xs font-mono uppercase tracking-[0.8em] text-purple-200/80 bg-purple-900/20 backdrop-blur-md px-10 py-3 border border-purple-500/30">
              Arquitectura de Luz & Vanguardia Técnica
            </p>
            <Link 
              to="/contacto"
              className="px-16 py-6 border border-purple-500 text-[10px] font-mono tracking-[0.4em] uppercase hover:bg-purple-600 hover:text-white transition-all bg-purple-900/10 backdrop-blur-sm shadow-[0_0_30px_rgba(168,85,247,0.2)]"
            >
              Iniciar Proyecto —
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 z-20"
        >
          <ArrowDown className="text-purple-500/50 w-8 h-8" />
        </motion.div>
      </section>

      {/* SECCIÓN FILUXOPHY: Texto Literal y Valores Interactivos */}
      <section className="py-48 bg-[#030303] px-6 relative overflow-hidden">
        {/* Decorativo de fondo */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/5 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-mono uppercase tracking-[1em] text-purple-600 mb-20 block italic font-bold"
          >
            Filuxophy
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start mb-48">
            <h3 className="text-3xl md:text-6xl font-light tracking-tighter leading-[1.2] text-white/90 italic border-l-4 border-purple-500 pl-12 py-4">
              "Creemos en el poder de las emociones. Por más de 5 años nos hemos obsesionado con los detalles para diseñar experiencias sensoriales fuera de serie."
            </h3>
            
            <div className="space-y-12 pt-4">
              <p className="text-gray-400 font-light text-xl leading-relaxed">
                Lux Studio nace de la intersección entre la arquitectura, la ingeniería y el arte digital. Somos un laboratorio de experiencias que redefine cómo el ser humano habita los espacios a través de la luz.
              </p>
              <div className="flex gap-12">
                 <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-white tracking-tighter">+5</span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-purple-500">Años de Exp</span>
                 </div>
                 <div className="flex flex-col gap-2">
                    <span className="text-4xl font-bold text-white tracking-tighter">100%</span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-purple-500">Precisión Técnica</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.8em] text-gray-600 mb-16">Nuestros Valores</h4>
            <div className="divide-y divide-purple-500/10">
              {values.map((v, i) => (
                <div key={i} className="py-12">
                  <button 
                    className="w-full flex justify-between items-center text-left group"
                    onClick={() => setActiveValue(activeValue === i ? null : i)}
                  >
                    <span className={`text-2xl md:text-5xl font-light tracking-tight transition-all duration-500 ${activeValue === i ? "text-purple-400 pl-4" : "text-white/60 group-hover:text-white"}`}>
                      {v.title}
                    </span>
                    {activeValue === i ? <Minus className="w-8 h-8 text-purple-500" /> : <Plus className="w-8 h-8 text-white/20 group-hover:text-white" />}
                  </button>
                  <AnimatePresence>
                    {activeValue === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-10 text-gray-400 font-light text-xl max-w-2xl leading-relaxed italic">
                          {v.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN WHAT WE DO: Secciones Inmersivas */}
      <section className="bg-black pt-48 overflow-hidden">
        <div className="px-6 mb-32">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-[10px] font-mono uppercase tracking-[1em] text-purple-500 mb-8 font-bold italic">Expertisse</h2>
            <h3 className="text-4xl md:text-9xl font-display font-bold tracking-tighter text-white leading-none">VANGUARDIA <br /> EN ESCENA.</h3>
          </div>
        </div>

        <div className="space-y-0">
          {services_preview.map((s, i) => (
            <div key={i} className={`relative flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} min-h-[80vh] border-t border-white/5`}>
              <div className="w-full md:w-1/2 relative overflow-hidden group">
                <img 
                  src={s.img} 
                  alt={s.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 md:hidden"></div>
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center p-12 md:p-24 relative bg-black">
                <span className="text-[10px] font-mono text-purple-500 mb-6 block uppercase tracking-[0.4em]">0{i + 1} — Expertise</span>
                <h4 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 uppercase tracking-tighter italic">{s.title}</h4>
                <p className="text-gray-400 text-xl font-light mb-12 max-w-md leading-relaxed italic">
                  {s.desc}
                </p>
                <Link 
                  to={s.link} 
                  className="inline-flex items-center gap-6 group/btn"
                >
                  <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-white group-hover/btn:text-purple-400 transition-colors">Saber más</span>
                  <div className="w-16 h-[1px] bg-purple-500 group-hover/btn:w-32 transition-all duration-500"></div>
                </Link>

                {/* Background numbers for that editorial feel */}
                <span className="absolute bottom-12 right-12 text-[15rem] font-display font-black text-white/[0.02] pointer-events-none select-none leading-none">0{i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED BY: Proyectos Elites */}
      <section className="py-48 px-6 bg-[#030303] border-t border-purple-500/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[10px] font-mono uppercase tracking-[1em] text-center text-gray-700 mb-32">Marcas que confían en Lux</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 items-center justify-items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {["CASHMERE", "ALVEAR", "VOGUE", "CASA SILENCIO", "MUSEO"].map((c) => (
              <div key={c} className="text-2xl font-mono tracking-tighter border border-white/10 px-8 py-3 hover:border-purple-500 hover:text-white transition-all text-gray-500">{c}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL & FORMULARIO */}
      <section className="py-48 px-6 bg-black relative overflow-hidden border-t border-white/5">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.03)_0%,transparent_70%)]"></div>
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
               <div className="text-left">
                  <h2 className="text-[10px] font-mono uppercase tracking-[1em] text-purple-500 mb-8 font-bold italic">Próximo Paso</h2>
                  <h3 className="text-5xl md:text-9xl font-display font-bold tracking-tighter text-white mb-12 leading-[0.9] uppercase">¿LISTO <br /> PARA EL <br /> <span className="text-purple-500 italic">SIGUIENTE</span> <br /> NIVEL?</h3>
                  <p className="text-gray-500 font-light text-xl max-w-sm italic leading-relaxed">
                    Hagamos que la luz sea el lenguaje de tu próximo gran proyecto. Respuesta técnica en menos de 24 horas.
                  </p>
               </div>

               <div className="bg-[#050505] p-8 md:p-16 border border-white/5 shadow-2xl relative">
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-purple-500/30"></div>
                  
                  <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="relative group">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Nombre *</label>
                          <input type="text" required className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white placeholder-gray-800" placeholder="Escribe tu nombre" />
                       </div>
                       <div className="relative group">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Email *</label>
                          <input type="email" required className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white placeholder-gray-800" placeholder="correo@dominio.com" />
                       </div>
                    </div>

                    <div className="relative group">
                       <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Tipo de Proyecto *</label>
                       <select required className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-purple-500 transition-all font-light appearance-none text-gray-500 cursor-pointer">
                          <option>Seleccionar categoría...</option>
                          <option>CORPORATE / LANZAMIENTO</option>
                          <option>SOCIAL / GALA / BODA</option>
                          <option>STAGE / DJ BOOTH / ESCENARIO</option>
                          <option>INSTALACIÓN FIJA / MUSEO</option>
                       </select>
                    </div>

                    <div className="relative group">
                       <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Tu Visión *</label>
                       <textarea required rows={3} className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white placeholder-gray-800" placeholder="Cuéntanos brevemente sobre la experiencia que buscas crear..."></textarea>
                    </div>

                    <motion.button 
                       whileHover={{ scale: 1.02 }}
                       whileTap={{ scale: 0.98 }}
                       className="w-full bg-purple-600 text-white py-8 font-mono text-[10px] uppercase tracking-[0.8em] transition-all hover:bg-purple-500 shadow-[0_0_50px_rgba(168,85,247,0.2)]"
                    >
                       Enviar Solicitud —
                    </motion.button>
                  </form>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
