import { motion } from 'motion/react';
import { Leaf, Coffee, Clock } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Leaf className="w-6 h-6 text-brand-green" />,
      title: "Fresh Ingredients",
      desc: "Locally sourced, high-quality ingredients prepared daily."
    },
    {
      icon: <Coffee className="w-6 h-6 text-brand-accent" />,
      title: "Cozy Space",
      desc: "A trendy, comfortable atmosphere perfect for any occasion."
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-dark" />,
      title: "Quick Service",
      desc: "Fast, friendly service without compromising on quality."
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
                alt="Coffee and food"
                className="rounded-2xl w-full h-64 object-cover mt-8"
                referrerPolicy="no-referrer"
              />
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop"
                alt="Restaurant Interior"
                className="rounded-2xl w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-6">
                More than just a meal.<br/>
                <span className="text-brand-accent">It's an experience.</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                Located in the heart of Al Wakrah, Roost is your go-to spot for great food, 
                excellent coffee, and unbeatable vibes. Whether you're catching up with friends, 
                grabbing a quick bite, or looking for the perfect Instagram shot, we've got you covered.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex flex-col items-start">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 border border-gray-100">
                      {feature.icon}
                    </div>
                    <h3 className="font-heading font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
