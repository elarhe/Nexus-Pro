import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from '../components/StarRating';

const STORES = [
  { 
    id: 'madrid', 
    city: 'Madrid Central', 
    address: 'Gran Vía, 28, 28013 Madrid', 
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.616641249767!2d-3.7059733!3d40.420173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287e0766104f%3A0x696803798939c366!2sGran%20V%C3%ADa%2C%20Madrid!5e0!3m2!1ses!2ses!4v1709810000000",
    hours: { week: "10:00 - 22:00", weekend: "11:00 - 21:00" }
  },
  { 
    id: 'bcn', 
    city: 'Barcelona Studio', 
    address: 'Passeig de Gràcia, 92, 08008 Barcelona', 
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.1251910626353!2d2.1589139!3d41.3916538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a29367c3b999%3A0xc34614c9c22e4c4!2sPasseig%20de%20Gr%C3%A0cia%2C%20Barcelona!5e0!3m2!1ses!2ses!4v1709810000000",
    hours: { week: "09:00 - 21:00", weekend: "10:00 - 20:00" }
  }
];

const Locations = () => {
  const { t } = useLang();
  const { user } = useAuth();
  
  const [allReviews, setAllReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('store_reviews_v1');
      return saved ? JSON.parse(saved) : { madrid: [], bcn: [] };
    } catch(e) { return { madrid: [], bcn: [] }; }
  });

  const [reviewInput, setReviewInput] = useState({ madrid: "", bcn: "" });

  useEffect(() => {
    localStorage.setItem('store_reviews_v1', JSON.stringify(allReviews));
  }, [allReviews]);

  const addReview = (id) => {
    const text = reviewInput[id];
    if (!text?.trim()) return;

    const newReview = {
      id: Date.now(),
      user: user?.username || 'Guest',
      text: text,
      date: new Date().toLocaleDateString()
    };

    setAllReviews(prev => ({
      ...prev,
      [id]: [newReview, ...prev[id]]
    }));
    
    setReviewInput(prev => ({ ...prev, [id]: "" }));
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto pt-10 pb-20 px-4">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 italic text-center dark:text-white text-zinc-900 uppercase">Nuestras Sedes.</h1>
        
        <div className="space-y-32">
          {STORES.map((store) => (
            <div key={store.id} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              
              <div className="space-y-8">
                <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[3rem] overflow-hidden shadow-2xl border dark:border-zinc-800">
                  <iframe src={store.map} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
                </div>
                
                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2.5rem] border dark:border-zinc-800">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-6">{t?.hours || "Horario"}</h3>
                  <div className="flex justify-between border-b dark:border-zinc-800 pb-4 mb-4 text-xs font-bold">
                    <span className="text-zinc-500">{t?.monFri || "L-V"}</span>
                    <span className="dark:text-white">{store.hours.week}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-zinc-500">{t?.satSun || "S-D"}</span>
                    <span className="dark:text-white">{store.hours.weekend}</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest mb-4 block tracking-[0.3em]">● Abierto ahora</span>
                <h2 className="text-5xl font-black tracking-tighter mb-2 dark:text-white text-zinc-900">{store.city}</h2>
                <p className="text-zinc-400 font-medium mb-12">{store.address}</p>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b dark:border-zinc-800 pb-2">{t?.reviews || "Reseñas"}</h4>
                  
                  <div className="flex gap-2">
                    <input 
                      value={reviewInput[store.id]}
                      onChange={(e) => setReviewInput({...reviewInput, [store.id]: e.target.value})}
                      placeholder={t?.placeholderReview || "Tu opinión..."}
                      className="flex-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-4 rounded-2xl text-xs outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button onClick={() => addReview(store.id)} className="bg-blue-600 text-white px-6 rounded-2xl text-[10px] font-black uppercase hover:bg-black transition-all">Enviar</button>
                  </div>

                  <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {allReviews[store.id]?.map(rev => (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={rev.id} className="p-5 bg-white dark:bg-zinc-900 border dark:border-zinc-800 rounded-[2rem] shadow-sm">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-black text-blue-500 uppercase">@{rev.user}</span>
                          <span className="text-[9px] text-zinc-400">{rev.date}</span>
                        </div>
                        <p className="text-xs font-medium dark:text-zinc-300 italic">"{rev.text}"</p>
                      </motion.div>
                    ))}
                    {allReviews[store.id]?.length === 0 && <p className="text-[10px] text-zinc-400 italic">No hay reseñas aún.</p>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Locations;