import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { useLang } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const { t } = useLang();

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto pt-10 px-4 pb-20">
        
        {/* HERO SECTION SOBRE NOSOTROS */}
        <header className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4"
          >
            {t.about}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-gray-900 mb-8 italic"
          >
            NEXUS <br /> Heritage.
          </motion.h1>
        </header>

        {/* HISTORIA - DISEÑO EDITORIAL */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black mb-6 uppercase tracking-tighter">{t.ourStory}</h2>
            <p className="text-gray-500 leading-relaxed text-lg font-medium mb-6">
              {t.storyText}
            </p>
            <p className="text-gray-400 leading-relaxed text-sm">
              Lo que comenzó como un proyecto experimental en el desarrollo con el MacBook Pro M4 Pro, 
              se ha convertido en un estándar de excelencia. Creemos que la herramienta que usas 
              define el resultado de tu trabajo.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-gray-100 rounded-[4rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Workspace"
            />
          </motion.div>
        </section>

        {/* VALORES - GRID MINIMALISTA */}
        <section className="bg-gray-900 rounded-[4rem] p-12 md:p-24 text-white">
          <h2 className="text-center text-4xl font-black mb-20 italic tracking-tighter">{t.mission}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center">
              <span className="text-4xl mb-6 block">💎</span>
              <h4 className="font-black uppercase tracking-widest text-[10px] mb-4 text-blue-400">Calidad</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Seleccionamos cada producto de nuestra tienda con estándares de lujo.</p>
            </div>
            <div className="text-center">
              <span className="text-4xl mb-6 block">🚀</span>
              <h4 className="font-black uppercase tracking-widest text-[10px] mb-4 text-blue-400">Innovación</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Software fluido optimizado para la última generación de hardware.</p>
            </div>
            <div className="text-center">
              <span className="text-4xl mb-6 block">🌍</span>
              <h4 className="font-black uppercase tracking-widest text-[10px] mb-4 text-blue-400">Comunidad</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Unimos a profesionales de todo el mundo en un ecosistema único.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default AboutUs;