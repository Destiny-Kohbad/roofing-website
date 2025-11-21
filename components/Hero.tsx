import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image - High quality slate roof closeup */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop" 
          alt="Quality Slate Roofing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white pt-16">
        <div className="animate-fade-in-up max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-600/90 border border-brand-500/50 backdrop-blur-sm text-white text-sm font-bold uppercase tracking-wider mb-6">
            Free Estimates • No Call Out Charge
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6 text-white drop-shadow-lg">
            Expert Roofing in<br />
            <span className="text-brand-400">Plymouth & Devon</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Specializing in slating, tiling, flat roofing, and lead work. 
            With over 25 years of experience, D-S Roofing delivers quality craftsmanship for your home.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold text-lg transition-all transform hover:translate-y-[-2px] shadow-lg shadow-brand-600/20 flex items-center justify-center group"
            >
              Get a Free Quote
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-lg font-semibold text-lg transition-all"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 hidden md:block">
        <div className="w-1 h-12 rounded-full border-2 border-current flex justify-center pt-2">
          <div className="w-1 h-2 bg-current rounded-full"></div>
        </div>
      </div>
    </section>
  );
};