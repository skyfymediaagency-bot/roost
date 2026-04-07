import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="font-heading font-bold text-4xl tracking-tight text-white mb-6 block">
              ROOST<span className="text-brand-accent">.</span>
            </a>
            <p className="text-gray-400 max-w-sm mb-8">
              Where great taste meets good vibes. Your favorite spot in Al Wakrah for coffee, food, and community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all text-gray-400">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all text-gray-400">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all text-gray-400">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-brand-accent transition-colors">Our Menu</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-brand-accent transition-colors">Gallery</a></li>
              <li><a href="#location" className="text-gray-400 hover:text-brand-accent transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Al Wakrah, Qatar</li>
              <li>+974 3377 9981</li>
              <li>hello@roost.qa</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Roost Restaurant. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
