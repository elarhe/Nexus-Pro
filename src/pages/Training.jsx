import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import { useLang } from '../context/LanguageContext';
import { useShop } from '../context/ShopContext'; // <-- IMPORTANTE
import { motion, AnimatePresence } from 'framer-motion';

const Training = () => {
  const { t } = useLang();
  const { courses, rules, faqs } = useShop(); // <-- LEEMOS DEL CONTEXTO
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto pt-10 pb-40 px-4">
        <header className="mb-20 text-center">
          <h1 className="text-7xl font-black tracking-tighter dark:text-white text-zinc-900 uppercase italic leading-none">{t?.training}.</h1>
          
          <div className="flex justify-center gap-4 mt-12 bg-zinc-100 dark:bg-zinc-900 p-2 rounded-[2.5rem] w-fit mx-auto border dark:border-zinc-800 shadow-inner">
            {['courses', 'rules', 'faq'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-10 py-3.5 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === tab ? 'bg-white dark:bg-zinc-800 dark:text-white text-zinc-900 shadow-xl scale-105' : 'text-zinc-400'}`}>
                {tab === 'courses' ? 'Cursos' : tab === 'rules' ? 'Normas' : 'FAQ'}
              </button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'courses' && (
            <motion.div key="courses" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {courses.map(course => (
                <div key={course.id} className="bg-white dark:bg-zinc-900 rounded-[3.5rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-xl group">
                  <div className="h-48 overflow-hidden relative">
                    <img src={course.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90" alt="" />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[8px] font-black px-3 py-1 rounded-full uppercase">{course.duration}</div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-black text-sm mb-6 leading-tight dark:text-white text-zinc-900 uppercase tracking-tighter h-10 overflow-hidden">{course.title}</h3>
                    <div className="w-full h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-8 overflow-hidden"><div className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]" style={{ width: `${course.progress}%` }}></div></div>
                    <a href={course.videoUrl} target="_blank" rel="noreferrer" className="block w-full py-4 rounded-2xl bg-zinc-900 dark:bg-blue-600 text-white text-center text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 shadow-xl active:scale-95 transition-all">Empezar</a>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'rules' && (
            <motion.div key="rules" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rules.map((rule) => (
                <div key={rule.id} className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 flex items-start gap-6 shadow-sm hover:shadow-xl transition-all group">
                  <div className="w-14 h-14 bg-zinc-50 dark:bg-zinc-950 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">{rule.icon}</div>
                  <div>
                    <h3 className="font-black uppercase tracking-tighter text-lg mb-2 dark:text-white text-zinc-900">{rule.title}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs font-medium italic leading-relaxed">"{rule.desc}"</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <motion.div key="faq" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <details key={faq.id} className="group bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 p-8 cursor-pointer shadow-sm hover:shadow-md transition-all">
                  <summary className="list-none flex justify-between items-center font-black uppercase text-xs tracking-widest dark:text-zinc-200 text-zinc-900">{faq.q}<span className="text-blue-600 text-2xl font-light transition-transform group-open:rotate-45">+</span></summary>
                  <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400 font-medium border-t border-zinc-50 dark:border-zinc-800 pt-6 italic">{faq.a}</p>
                </details>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
};

export default Training;