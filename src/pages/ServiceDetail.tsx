import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const serviceData = {
  "corporate": {
    title: "Corporate",
    full_desc: "Alta vanguardia en espacios de trabajo que potencian la productividad y el bienestar.",
    img: "https://luxstudio.com.mx/img/inicio_servicio1.jpg",
    scope: ["Diseño de iluminación centrado en el humano", "Automatización de escenas productivas", "Cálculo de niveles de lux para normatividad", "Integración con sistemas BMS"],
    process: "Desde el análisis de flujos de trabajo hasta la programación de ritmos circadianos.",
    is_for: ["Empresas que buscan retener talento", "Espacios de coworking de lujo", "Edificios corporativos premium"],
    testimonial: "Lux Studio cambió la dinámica de nuestra oficina. El cansancio visual se redujo drásticamente.",
    client: "Global Corp Santa Fe"
  },
  "social": {
    title: "Social",
    full_desc: "Atmósferas efímeras que transforman un evento en un recuerdo eterno.",
    img: "https://luxstudio.com.mx/img/servicio6/imagen2.jpg",
    scope: ["Mapping decorativo", "Iluminación puntual de banquetes", "Pistas de baile dinámicas", "Gestión de energía y plantas de luz"],
    process: "Diseño coordinado con el wedding planner para sincronizar cada momento de la noche.",
    is_for: ["Bodas destino de alto perfil", "Planeadores que buscan excelencia técnica", "Espacios históricos y jardines"],
    testimonial: "La luz creó una magia que ninguna otra decoración pudo igualar.",
    client: "Boda Mitla 2023"
  },
  "dj-booths": {
     title: "DJ Booths & Stages",
     full_desc: "Estructuras lumínicas de alto impacto para escenarios de clase mundial.",
     img: "https://luxstudio.com.mx/img/inicio_servicio2.jpg",
     scope: ["Sistemas de luz rítmica", "Efectos atmosféricos (niebla, láser técnico)", "Diseño de booths estructurales", "Integración con audio-reactividad"],
     process: "Curaduría técnica adaptada al tono del artista y la energía del escenario.",
     is_for: ["Festivales de música electrónica", "Stages corporativos de alto impacto", "Clubes de élite"],
     testimonial: "El escenario cobró vida propia. Fue una experiencia sensorial completa.",
     client: "Festival Bravo GNP"
  }
};

export default function ServiceDetail() {
  const { id } = useParams();
  const service = serviceData[id as keyof typeof serviceData];

  if (!service) return <div className="pt-48 text-center text-white">Servicio no encontrado.</div>;

  return (
    <div className="bg-black pt-32 min-h-screen">
      {/* Intro Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={service.img} className="w-full h-full object-cover opacity-40 grayscale" alt={service.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
           <Link to="/servicios" className="text-[10px] font-mono tracking-widest text-white/40 mb-12 block hover:text-white transition-colors">← Volver a Servicios</Link>
           <h2 className="text-[10px] font-mono uppercase tracking-[1em] text-gray-500 mb-8">Servicio.</h2>
           <h3 className="text-5xl md:text-9xl font-light tracking-tighter mb-12 italic">{service.title}</h3>
           <p className="max-w-2xl text-xl md:text-2xl font-light text-gray-300 leading-relaxed italic border-l border-white/20 pl-12">
             "{service.full_desc}"
           </p>
        </div>
      </section>

      {/* Alcance, Proceso, "Es para tí" - Plan Mon Palette Página 7 */}
      <section className="py-48 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-24">
          
          {/* Lo que incluye */}
          <div className="space-y-12">
             <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-12">Alcance / Qué incluye</h4>
             <ul className="space-y-8">
               {service.scope.map((s, i) => (
                 <li key={i} className="flex gap-4 items-start group">
                   <CheckCircle2 className="w-5 h-5 text-white/20 group-hover:text-white transition-colors shrink-0" />
                   <span className="text-gray-400 font-light group-hover:text-white transition-colors">{s}</span>
                 </li>
               ))}
             </ul>
          </div>

          {/* El Proceso */}
          <div className="space-y-12">
             <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-12">El Proceso</h4>
             <p className="text-2xl font-light text-gray-500 leading-snug">
               {service.process}
             </p>
             <div className="h-[1px] w-full bg-white/5"></div>
             <p className="text-gray-600 font-light text-sm leading-relaxed italic">
               Metodología certificada Lux Studio.
             </p>
          </div>

          {/* Es para tí si */}
          <div className="space-y-12">
             <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-12">Es para tí si...</h4>
             <div className="space-y-6">
               {service.is_for.map((f, i) => (
                 <div key={i} className="p-6 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                    <p className="text-gray-400 font-light text-sm italic">{f}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* Testimonio */}
      <section className="py-48 bg-[#050505] px-6">
         <div className="max-w-4xl mx-auto text-center">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.5em] text-gray-700 mb-16 italic">Testimonio</h4>
            <p className="text-3xl md:text-5xl font-light tracking-tighter italic text-white/80 mb-12 leading-tight">
               "{service.testimonial}"
            </p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-gray-600">— {service.client}</p>
         </div>
      </section>

      {/* Acción final CTA */}
      <section className="py-48 px-6 text-center border-t border-white/5">
         <h4 className="text-[10px] font-mono uppercase tracking-[0.8em] text-gray-600 mb-16">¿Iniciamos?</h4>
         <Link to="/contacto" className="text-5xl md:text-8xl font-light tracking-tighter hover:italic transition-all group inline-flex items-center gap-6">
            Agendar cita <ArrowRight className="w-12 h-12 md:w-20 md:h-20 opacity-20 group-hover:opacity-100 transition-opacity" />
         </Link>
      </section>
    </div>
  );
}
