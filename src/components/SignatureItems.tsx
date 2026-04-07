import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const signatures = [
  {
    name: "Roost Signature Burger",
    desc: "Double smashed beef patty, caramelized onions, house sauce, brioche bun.",
    price: "QR 45",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
    badge: "Most Loved"
  },
  {
    name: "Truffle Mushroom Pasta",
    desc: "Creamy wild mushroom sauce, fresh truffle shavings, parmesan.",
    price: "QR 55",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=2070&auto=format&fit=crop",
    badge: "Trending"
  },
  {
    name: "Saffron Milk Cake",
    desc: "Light sponge cake soaked in saffron-infused milk, topped with cream.",
    price: "QR 35",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1974&auto=format&fit=crop",
    badge: "Must Try"
  }
];

export default function SignatureItems() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-4">Signature Dishes</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">The dishes that made us famous. Crafted with passion, served with style.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {signatures.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-brand-light border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-brand-accent fill-brand-accent" />
                  <span className="text-xs font-semibold text-brand-dark uppercase tracking-wider">{item.badge}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading text-xl font-bold text-brand-dark">{item.name}</h3>
                  <span className="font-heading font-bold text-brand-accent text-lg">{item.price}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
