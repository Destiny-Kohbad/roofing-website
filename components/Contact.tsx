import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-20 bg-slate-900 text-white scroll-mt-24">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Your Free Quote Today</h2>
            <p className="text-slate-400 mb-8 text-lg">
              Contact us for a no-obligation survey and quotation. We offer competitive prices and no call-out charges.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-brand-600 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-brand-400 font-bold uppercase tracking-wide">Call Us</p>
                  <a href="tel:07815578777" className="block text-xl font-semibold hover:text-brand-400 transition-colors">Mobile: 07815 578777</a>
                  <a href="tel:01752217413" className="block text-lg text-slate-300 hover:text-white transition-colors">Office: 01752 217413</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-600 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-brand-400 font-bold uppercase tracking-wide">Email Us</p>
                  <a href="mailto:info@d-sroofing.co.uk" className="text-lg hover:text-brand-400 transition-colors">info@d-sroofing.co.uk</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-600 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-brand-400 font-bold uppercase tracking-wide">Areas Covered</p>
                  <p className="text-slate-300 mt-1">
                    Plymouth, Tavistock, Ivybridge, Saltash,<br/> 
                    Torpoint, Liskeard, Bodmin & Surrounding Areas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Mockup */}
          <div className="bg-white rounded-2xl p-8 text-slate-900 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" placeholder="Your number" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Required</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white">
                  <option>General Repair</option>
                  <option>New Roof / Re-roof</option>
                  <option>Flat Roofing</option>
                  <option>Guttering / Fascias</option>
                  <option>Chimney Work</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-brand-600/30">
                Send Message
              </button>
              <p className="text-xs text-slate-500 text-center mt-4">
                We'll never share your details. See our privacy policy.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};