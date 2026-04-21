import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function LuxLogo({ className = "h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 300 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="chromeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#F3F4F6" />
          <stop offset="50%" stopColor="#9CA3AF" />
          <stop offset="60%" stopColor="#D1D5DB" />
          <stop offset="100%" stopColor="#4B5563" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* L */}
      <path 
        d="M30 20 V70 Q30 80 40 80 H80" 
        stroke="url(#chromeGradient)" 
        strokeWidth="10" 
        strokeLinecap="round" 
        filter="url(#glow)"
      />
      
      {/* U */}
      <path 
        d="M105 20 V70 Q105 80 115 80 H145 Q155 80 155 70 V20" 
        stroke="url(#chromeGradient)" 
        strokeWidth="10" 
        strokeLinecap="round" 
        filter="url(#glow)"
      />
      
      {/* X with Spark */}
      <g filter="url(#glow)">
        <path d="M185 25 L215 48 M235 62 L265 85" stroke="url(#chromeGradient)" strokeWidth="10" strokeLinecap="round" />
        <path d="M265 25 L235 48 M215 62 L185 85" stroke="url(#chromeGradient)" strokeWidth="10" strokeLinecap="round" />
        {/* The Spark Link */}
        <path 
          d="M210 55 L225 45 L220 65 L240 55" 
          stroke="white" 
          strokeWidth="2" 
          className="animate-pulse"
          style={{ filter: 'drop-shadow(0 0 5px #fff)' }}
        />
      </g>
    </svg>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Acerca de", path: "/acerca" },
    { name: "Servicios", path: "/servicios" },
    { name: "Portafolio", path: "/portafolio" },
    { name: "Contacto", path: "/contacto" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-black/90 backdrop-blur-md py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center group relative">
          <LuxLogo className="h-8 md:h-10 transition-transform group-hover:scale-105 duration-500" />
          <div className="absolute inset-0 bg-purple-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12">
          {links.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-[10px] font-mono uppercase tracking-[0.3em] transition-colors hover:text-white ${location.pathname === link.path ? "text-white" : "text-gray-500"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-black border-b border-white/5 py-8 flex flex-col items-center gap-6 md:hidden"
        >
          {links.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-400"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="py-24 bg-black border-t border-white/5 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="block mb-8 opacity-40 hover:opacity-100 transition-opacity scale-75 origin-left">
            <LuxLogo className="h-12" />
          </Link>
          <p className="text-gray-500 font-light text-sm max-w-sm leading-relaxed">
            Arquitectura de luz y vanguardia técnica. Diseñamos experiencias sensoriales que transforman la realidad.
          </p>
        </div>
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-white mb-6">Contacto</h4>
          <ul className="text-gray-500 text-sm font-light space-y-4">
            <li>delatorre@luxstudio.com.mx</li>
            <li>+52 55 7847 1697</li>
            <li>Ciudad de México</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-white mb-6">Legal</h4>
          <ul className="text-gray-500 text-sm font-light space-y-4 cursor-pointer">
            <li className="hover:text-white transition-colors">Aviso de Privacidad</li>
            <li className="hover:text-white transition-colors">Términos y Condiciones</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
        <div className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">© 2024 Luxstudio. Precision Engineering.</div>
        <div className="flex gap-8">
           <a href="https://www.instagram.com/luxstudio__/" target="_blank" className="text-[10px] font-mono uppercase text-gray-600 hover:text-white">Instagram</a>
           <a href="https://www.tiktok.com/@luxstudio__" target="_blank" className="text-[10px] font-mono uppercase text-gray-600 hover:text-white">TikTok</a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppBubble() {
  return (
    <motion.a 
      href="https://wa.me/525578471697"
      target="_blank"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] p-4 rounded-full shadow-2xl"
    >
      <MessageCircle className="w-8 h-8 text-white fill-white" />
    </motion.a>
  );
}
