import React from 'react';

export const Gallery: React.FC = () => {
  // Images strictly related to roofs and buildings
  const images = [
    {
      src: "https://images.unsplash.com/photo-1625234169773-5f9363761c06?q=80&w=800&auto=format&fit=crop",
      caption: "Slate Roof Specialists"
    },
    {
      src: "https://images.unsplash.com/photo-1592505639628-db448405c743?q=80&w=800&auto=format&fit=crop",
      caption: "Tiling Repairs"
    },
    {
      src: "https://images.unsplash.com/photo-1635327167611-2b8760280664?q=80&w=800&auto=format&fit=crop",
      caption: "Complete Re-Roofs"
    },
    {
      src: "https://images.unsplash.com/photo-1626866859146-d95cb5245387?q=80&w=800&auto=format&fit=crop",
      caption: "Chimney & Lead Work"
    },
    {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      caption: "New Constructions"
    },
    {
      src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=800&auto=format&fit=crop",
      caption: "Fascias & Guttering"
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Recent Projects</h2>
          <p className="text-slate-600">Quality workmanship across Plymouth and surrounding areas.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-xl shadow-md aspect-[4/3] cursor-pointer bg-slate-100">
              <img 
                src={item.src} 
                alt={`Roofing project ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <span className="text-white font-bold text-lg tracking-wide">{item.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};