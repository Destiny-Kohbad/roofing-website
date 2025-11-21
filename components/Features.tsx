import React from 'react';
import { ShieldCheck, Banknote, Clock, Award } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-center group hover:-translate-y-1 duration-300">
    <div className="inline-flex p-4 rounded-full bg-brand-50 text-brand-600 mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
  </div>
);

export const Features: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Fully Insured",
      description: "Complete peace of mind with full public liability insurance. All our work is guaranteed."
    },
    {
      icon: <Award size={28} />,
      title: "NVQ Qualified",
      description: "Our team holds NVQ Level 2 qualifications and is fully CSCS registered for site safety and quality."
    },
    {
      icon: <Banknote size={28} />,
      title: "Free Estimates",
      description: "We offer free, no-obligation estimates with no hidden call-out charges. Honest, transparent pricing."
    },
    {
      icon: <Clock size={28} />,
      title: "Reliable Service",
      description: "We pride ourselves on turning up when we say we will and completing work to the highest standard."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2">Who We Are</h2>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose D-S Roofing?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            With over 25 years of experience serving Plymouth and surrounding areas, we have built a reputation for reliability and excellence in all aspects of roofing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, index) => (
            <FeatureCard key={index} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};