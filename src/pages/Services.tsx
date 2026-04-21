import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { serviceData } from "./ServiceDetail";

export default function Services() {
  return (
    <div className="bg-black pt-32 min-h-screen">
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32">
             <h2 className="text-[10px] font-mono uppercase tracking-[1em] text-gray-700 mb-8 italic">Servicios</h2>
             <h3 className="text-5xl md:text-9xl font-light tracking-tighter leading-[0.9] text-white">Líneas de <br/>Negocio.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {Object.entries(serviceData).map(([id, s]) => (
              <Link to={`/servicios/${id}`} key={id} className="group relative bg-black aspect-[3/4] md:aspect-square overflow-hidden">
                <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 p-12 flex flex-col justify-between">
                   <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40">Línea {id.toUpperCase()}</h4>
                   <div>
                      <h4 className="text-4xl md:text-6xl font-light tracking-tighter mb-6 group-hover:italic transition-all">{s.title}</h4>
                      <p className="text-gray-500 font-light text-sm max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700">Explorar alcances y procesos —</p>
                   </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
