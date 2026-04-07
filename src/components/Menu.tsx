import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const menuCategories = ['Breakfast', 'Mains', 'Snacks', 'Drinks'];

const menuData = {
  'Breakfast': [
    { name: 'Avocado Toast', desc: 'Sourdough, smashed avocado, poached eggs, chili flakes.', price: 'QR 38' },
    { name: 'Shakshuka', desc: 'Eggs baked in a rich tomato and bell pepper sauce, served with pita.', price: 'QR 42' },
    { name: 'Acai Bowl', desc: 'Organic acai, homemade granola, fresh berries, banana, coconut.', price: 'QR 45' },
    { name: 'French Toast', desc: 'Brioche, caramelized banana, maple syrup, mascarpone.', price: 'QR 35' },
  ],
  'Mains': [
    { name: 'Grilled Salmon', desc: 'Norwegian salmon, quinoa salad, lemon butter sauce.', price: 'QR 75' },
    { name: 'Chicken Milanese', desc: 'Breaded chicken breast, arugula salad, cherry tomatoes, parmesan.', price: 'QR 65' },
    { name: 'Wagyu Ribeye', desc: '250g Wagyu beef, roasted potatoes, peppercorn sauce.', price: 'QR 145' },
    { name: 'Penne Arrabbiata', desc: 'Spicy tomato sauce, garlic, fresh basil, parmesan.', price: 'QR 48' },
  ],
  'Snacks': [
    { name: 'Truffle Fries', desc: 'Crispy fries, truffle oil, parmesan, parsley.', price: 'QR 28' },
    { name: 'Dynamite Shrimp', desc: 'Crispy shrimp tossed in spicy mayo sauce.', price: 'QR 45' },
    { name: 'Edamame', desc: 'Steamed edamame with sea salt or spicy garlic.', price: 'QR 25' },
    { name: 'Chicken Sliders', desc: 'Two mini burgers, crispy chicken, slaw, house sauce.', price: 'QR 38' },
  ],
  'Drinks': [
    { name: 'Spanish Latte', desc: 'Espresso, condensed milk, textured milk.', price: 'QR 24' },
    { name: 'V60 Pour Over', desc: 'Single origin specialty coffee.', price: 'QR 26' },
    { name: 'Passionfruit Mojito', desc: 'Fresh passionfruit, mint, lime, soda.', price: 'QR 28' },
    { name: 'Matcha Latte', desc: 'Ceremonial grade matcha, vanilla, oat milk.', price: 'QR 26' },
  ]
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Breakfast');

  return (
    <section id="menu" className="py-24 bg-brand-dark text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Menu</h2>
          <p className="text-gray-400 text-lg">Carefully curated for every craving.</p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-brand-accent text-white'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
            >
              {menuData[activeCategory as keyof typeof menuData].map((item, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="flex justify-between items-baseline mb-2 border-b border-white/10 pb-2 group-hover:border-brand-accent/50 transition-colors">
                    <h3 className="font-heading text-xl font-semibold text-white group-hover:text-brand-accent transition-colors">{item.name}</h3>
                    <span className="font-heading font-bold text-brand-accent ml-4 shrink-0">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-8 py-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-brand-dark transition-all font-medium"
          >
            Download Full Menu PDF
          </a>
        </div>
      </div>
    </section>
  );
}
