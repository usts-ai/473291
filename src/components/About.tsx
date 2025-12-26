import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const values = [
    {
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque mission que nous menons.',
      icon: '⭐',
    },
    {
      title: 'Innovation',
      description: 'Nous intégrons les dernières innovations pour vous offrir les meilleures solutions.',
      icon: '🚀',
    },
    {
      title: 'Confiance',
      description: 'La confiance est au cœur de nos relations avec nos clients et partenaires.',
      icon: '🤝',
    },
    {
      title: 'Engagement',
      description: 'Nous nous engageons pleinement pour votre réussite et votre satisfaction.',
      icon: '💪',
    },
  ];

  return (
    <section id="apropos" className="py-20 bg-gradient-to-br from-[#002D62]/5 via-white to-[#00AEEF]/5 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00AEEF]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2E7D32]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] bg-clip-text text-transparent">
                À Propos de Nous
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Balmont Conseil est un cabinet de conseil premium spécialisé dans l'accompagnement
              stratégique et opérationnel des entreprises. Forts de plus de 15 ans d'expérience,
              nous aidons nos clients à transformer leurs défis en opportunités de croissance.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Notre approche personnalisée et notre expertise sectorielle nous permettent de
              proposer des solutions sur mesure qui répondent précisément à vos enjeux business.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Découvrir notre équipe
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
                alt="Équipe Balmont Conseil"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/50 to-transparent"></div>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl"
            >
              <div className="text-3xl font-bold text-[#002D62] mb-2">15+</div>
              <div className="text-gray-600">Années d'expertise</div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-[#333333] mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
