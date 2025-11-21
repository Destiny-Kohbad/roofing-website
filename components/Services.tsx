import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const ServiceCard: React.FC<{ title: string; description: string; items: string[] }> = ({ title, description, items }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
    <div className="h-2 bg-brand-500 w-0 group-hover:w-full transition-all duration-500"></div>
    <div className="p-8 flex-grow">
      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">{title}</h3>
      <p className="text-slate-600 mb-6 text-sm leading-relaxed">{description}</p>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start text-sm text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-brand-500 mr-2 mt-0.5 flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="p-6 pt-0 mt-auto">
      <a href="#contact" className="inline-flex items-center text-brand-600 font-semibold text-sm hover:text-brand-700 group/link">
        Request Quote <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
      </a>
    </div>
  </div>
);

export const Services: React.FC = () => {
  const services = [
    {
      title: "Slating & Tiling",
      description: "Expert installation and repair of slate and tile roofs. We match materials to your existing roof for a seamless finish.",
      items: ["Natural Slate", "Concrete & Clay Tiles", "Ridge Tiles", "Storm Damage Repairs"]
    },
    {
      title: "Flat Roofing",
      description: "Modern, high-performance flat roofing systems suitable for garages, extensions, and dormers.",
      items: ["High Performance Felt", "GRP Fibreglass", "Rubber Roofing", "Dormer Roofs"]
    },
    {
      title: "Lead Work",
      description: "Specialist lead work including flashings, valleys, and chimney trays to ensure your roof is watertight.",
      items: ["Lead Flashings", "Chimney Trays", "Lead Valleys", "Bay Windows"]
    },
    {
      title: "Roofline & Guttering",
      description: "Complete replacement and maintenance of fascias, soffits, and guttering systems in durable UPVC.",
      items: ["UPVC Fascias", "Soffits", "Guttering Replacement", "Cladding"]
    },
    {
      title: "Chimney Work",
      description: "Comprehensive chimney services including repairs, repointing, removal, and rebuilding.",
      items: ["Chimney Removal", "Rebuilds", "Repointing", "Capping & Cowls"]
    },
    {
      title: "Repairs & Maintenance",
      description: "From slipped tiles to major leaks, we offer fast and reliable repairs to protect your property.",
      items: ["Emergency Repairs", "Leak Detection", "Moss Removal", "Velux Windows"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2">Our Expertise</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Comprehensive Roofing Services</h3>
          <p className="text-lg text-slate-600">
            We cover all aspects of roofing across Plymouth, Tavistock, Ivybridge, Saltash, Torpoint, Liskeard, and Bodmin. No job is too big or too small.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <ServiceCard key={idx} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
};