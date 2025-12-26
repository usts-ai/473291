import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Stratégie & Conseil',
      description: 'Accompagnement stratégique personnalisé pour optimiser votre croissance et votre performance.',
      icon: '📊',
      color: 'from-[#002D62] to-[#00AEEF]',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
    {
      title: 'Transformation Digitale',
      description: 'Modernisez vos processus et adoptez les technologies les plus innovantes du marché.',
      icon: '💻',
      color: 'from-[#00AEEF] to-[#2E7D32]',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
    },
    {
      title: 'Optimisation Opérationnelle',
      description: 'Améliorez votre efficacité opérationnelle et réduisez vos coûts grâce à nos méthodes éprouvées.',
      icon: '⚙️',
      color: 'from-[#2E7D32] to-[#002D62]',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    },
    {
      title: 'Formation & Accompagnement',
      description: 'Développez les compétences de vos équipes avec nos programmes de formation sur mesure.',
      icon: '🎓',
      color: 'from-[#002D62] to-[#2E7D32]',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    },
    {
      title: 'Audit & Analyse',
      description: 'Diagnostics approfondis pour identifier les opportunités d\'amélioration et d\'optimisation.',
      icon: '🔍',
      color: 'from-[#00AEEF] to-[#002D62]',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    },
    {
      title: 'Gestion de Projet',
      description: 'Pilotage expert de vos projets complexes avec une méthodologie agile et performante.',
      icon: '📈',
      color: 'from-[#2E7D32] to-[#00AEEF]',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
  ];

  return (
    <section id="solutions" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] bg-clip-text text-transparent">
              Nos Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des services sur mesure pour répondre à tous vos besoins en conseil et accompagnement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              </div>

              <div className="p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#333333] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 text-[#00AEEF] font-semibold flex items-center group-hover:text-[#002D62] transition-colors duration-300"
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>

              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-bl-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
