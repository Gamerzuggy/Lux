import { motion } from "motion/react";

const projects = [
  { title: "Gala Mitla 2023", client: "Casa Silencio", loc: "Oaxaca, MX", year: "2023", challenge: "Iluminación inmersiva en zona arqueológica sin impacto estructural.", img: "https://luxstudio.com.mx/img/servicio6/imagen2.jpg" },
  { title: "Inmersion Tech", desc: "Laboratorio de luz interactiva.", client: "Museo Moscati", loc: "Querétaro, MX", year: "2022", challenge: "Crear el primer tomógrafo inmersivo del mundo.", img: "https://luxstudio.com.mx/img/inicio_servicio4.jpg" },
  { title: "Vogue Event", client: "Condé Nast", loc: "CDMX", year: "2021", challenge: "Entorno minimalista con acentos lumínicos de alta moda.", img: "https://luxstudio.com.mx/img/servicio6/imagen3.jpg" },
];

export default function Portfolio() {
  return (
    <div className="bg-black pt-32 min-h-screen">
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32">
             <h2 className="text-[10px] font-mono uppercase tracking-[0.8em] text-gray-700 mb-8 italic">Showcase</h2>
             <h3 className="text-5xl md:text-9xl font-light tracking-tighter leading-[0.9] text-white">Narrativa <br/>Visual.</h3>
          </div>

          <div className="space-y-48">
            {projects.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center"
              >
                <div className={`aspect-[4/5] bg-white/5 overflow-hidden filter grayscale hover:grayscale-0 transition-all duration-[1.5s] ${i % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                   <img src={p.img} alt={p.title} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-all" />
                </div>
                <div className={`space-y-12 ${i % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
                   <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-[0.6em] text-gray-600 mb-6">{p.year} / {p.loc}</h4>
                      <h3 className="text-5xl md:text-7xl font-light tracking-tighter mb-4 italic">{p.title}</h3>
                      <p className="text-gray-400 font-mono text-[10px] uppercase tracking-widest">— Cliente: {p.client}</p>
                   </div>
                   <div className="h-[1px] w-24 bg-white/20"></div>
                   <div>
                      <h5 className="text-[10px] font-mono uppercase tracking-widest text-white mb-6">El Reto y Solución</h5>
                      <p className="text-gray-400 font-light text-xl leading-relaxed italic border-l border-white/10 pl-12">
                        "{p.challenge}"
                      </p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
