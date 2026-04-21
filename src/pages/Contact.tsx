import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-black pt-32 min-h-screen">
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32">
             <h2 className="text-[10px] font-mono uppercase tracking-[0.8em] text-gray-700 mb-8 italic">Contacto</h2>
             <h3 className="text-5xl md:text-9xl font-light tracking-tighter leading-[0.9] text-white italic text-center">Conversemos.</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
             <div className="space-y-16">
                <p className="text-2xl font-light text-gray-400 leading-relaxed max-w-sm italic">
                  Hagamos que la luz sea el lenguaje de tu próximo gran proyecto.
                </p>
                
                <div className="space-y-8">
                   <div className="flex items-center gap-6 group">
                      <div className="w-12 h-12 border border-white/5 flex items-center justify-center group-hover:border-white transition-colors">
                         <Mail className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-gray-400 font-light hover:text-white transition-colors">delatorre@luxstudio.com.mx</span>
                   </div>
                   <div className="flex items-center gap-6 group">
                      <div className="w-12 h-12 border border-white/5 flex items-center justify-center group-hover:border-white transition-colors">
                         <Phone className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-gray-400 font-light hover:text-white transition-colors">+52 55 7847 1697</span>
                   </div>
                   <div className="flex items-center gap-6 group">
                      <div className="w-12 h-12 border border-white/5 flex items-center justify-center group-hover:border-white transition-colors">
                         <MapPin className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-gray-400 font-light">Ciudad de México, México</span>
                   </div>
                </div>

                <div className="pt-16 border-t border-white/5">
                   <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-700 mb-8 italic">Protocolo de Atención</h4>
                   <p className="text-gray-600 text-sm font-light">Respuesta técnica garantizada en menos de 24 horas hábiles.</p>
                </div>
             </div>

             <div className="bg-[#050505] p-12 border border-purple-500/10 shadow-[0_0_50px_rgba(168,85,247,0.05)]">
                <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="relative group">
                         <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Nombre Completo *</label>
                         <input type="text" required className="w-full bg-transparent border-b border-purple-500/20 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white" placeholder="John Doe" />
                      </div>
                      <div className="relative group">
                         <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Email o Teléfono *</label>
                         <input type="text" required className="w-full bg-transparent border-b border-purple-500/20 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white" placeholder="ejemplo@lux.com" />
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="relative group">
                         <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Tipo de Proyecto *</label>
                         <select required className="w-full bg-transparent border-b border-purple-500/20 py-4 focus:outline-none focus:border-purple-500 transition-all font-light appearance-none text-gray-400">
                            <option>Boda / Social</option>
                            <option>Corporativo / Lanzamiento</option>
                            <option>Instalación Fija / Arte Lumínico</option>
                            <option>DJ Booth / Escenario</option>
                         </select>
                      </div>
                      <div className="relative group">
                         <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Ubicación *</label>
                         <input type="text" required className="w-full bg-transparent border-b border-purple-500/20 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white" placeholder="CDMX, Santa Fe..." />
                      </div>
                   </div>

                   <div className="relative group">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-4 block font-bold">Mensaje *</label>
                      <textarea required rows={4} className="w-full bg-transparent border-b border-purple-500/20 py-4 focus:outline-none focus:border-purple-500 transition-all font-light text-white" placeholder="Cuéntanos sobre tu visión..."></textarea>
                   </div>

                   <motion.button 
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(168,85,247,1)" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-purple-600 text-white py-6 font-mono text-xs uppercase tracking-[0.5em] transition-colors shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                   >
                      Enviar Solicitud
                   </motion.button>
                </form>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
