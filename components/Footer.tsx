import React from 'react';
import { Hammer } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-white mb-4">
              <Hammer className="text-brand-500" />
              <span className="text-xl font-bold">D-S Roofing</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Professional roofing services based in Plymouth. Committed to quality workmanship and customer satisfaction for over 25 years.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-brand-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-brand-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="block">NVQ Qualified</span></li>
              <li><span className="block">CSCS Registered</span></li>
              <li><span className="block">Fully Insured</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {currentYear} D-S Roofing. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed securely with React.</p>
        </div>
      </div>
    </footer>
  );
};