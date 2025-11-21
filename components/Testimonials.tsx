import React from 'react';
import { Star } from 'lucide-react';

const QuoteCard: React.FC<{ name: string; location: string; text: string }> = ({ name, location, text }) => (
  <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100 relative">
    <div className="flex text-accent-500 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={18} fill="currentColor" />
      ))}
    </div>
    <p className="text-slate-600 italic mb-6 leading-relaxed">"{text}"</p>
    <div>
      <p className="font-bold text-slate-900">{name}</p>
      <p className="text-xs text-slate-500 uppercase tracking-wider">{location}</p>
    </div>
  </div>
);

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      location: "Plymouth",
      text: "D-S Roofing did a fantastic job on our extension. The team was polite, punctual, and the finish is excellent. Left the site spotless every day. Highly recommended."
    },
    {
      name: "Mike Thompson",
      location: "Tavistock",
      text: "Had a leak that two other companies failed to fix. D-S Roofing identified the problem immediately and sorted it at a very reasonable price. Great service."
    },
    {
      name: "David & Claire",
      location: "Ivybridge",
      text: "Complete re-roof of our Victorian property. The attention to detail with the slate work was impressive. A truly professional team from start to finish."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We built our reputation on word of mouth and quality workmanship. Here is what some of our clients have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <QuoteCard key={idx} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};