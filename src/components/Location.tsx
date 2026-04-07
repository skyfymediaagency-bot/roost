import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Info */}
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-8">Visit Us</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-1">Location</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Near Mr Juice, Shk. Abdulrahman Bin Jasim Al Thani St,<br />
                    Al Wakrah, Qatar
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center shrink-0">
                  <Clock className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-1">Hours</h3>
                  <p className="text-gray-600">
                    <span className="block">Sun - Wed: 8:00 AM - 11:00 PM</span>
                    <span className="block">Thu - Sat: 8:00 AM - 1:00 AM</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center shrink-0">
                  <Phone className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-1">Contact</h3>
                  <a href="tel:+97433779981" className="text-gray-600 hover:text-brand-accent transition-colors block">
                    +974 3377 9981
                  </a>
                  <a href="mailto:hello@roost.qa" className="text-gray-600 hover:text-brand-accent transition-colors block">
                    hello@roost.qa
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a 
                href="https://www.google.com/maps/place/Roost" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-brand-dark text-white font-medium hover:bg-black transition-colors"
              >
                Get Directions
              </a>
              <a 
                href="tel:+97433779981" 
                className="px-8 py-4 rounded-full border border-gray-200 text-brand-dark font-medium hover:border-brand-dark transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.391696001152!2d51.6033333!3d25.1561111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA5JzIyLjAiTiA1McKwMzYnMTIuMCJF!5e0!3m2!1sen!2sqa!4v1620000000000!5m2!1sen!2sqa" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Roost Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
