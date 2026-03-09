import React, { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useShop } from '../context/ShopContext';
import { useDebounce } from '../hooks/useDebounce';
import { useLang } from '../context/LanguageContext';
import MainLayout from '../layouts/MainLayout';
import StarRating from '../components/StarRating';
import { motion, AnimatePresence } from 'framer-motion';
import { IconHeart } from '../utils/Icons';

const CustomerShop = () => {
  const { t } = useLang();
  const [inputValue, setInputValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const debouncedSearch = useDebounce(inputValue, 500);
  const { favorites, toggleFavorite, productOverrides } = useShop();
  const shopRef = useRef(null);

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: apiService.getCategories });
  const { data, isFetching } = useQuery({
    queryKey: ['products', debouncedSearch, selectedCategory],
    queryFn: () => {
      if (debouncedSearch) return apiService.searchProducts(debouncedSearch);
      if (selectedCategory !== 'all') return apiService.getProductsByCategory(selectedCategory);
      return apiService.getProducts();
    },
    keepPreviousData: true,
  });

  return (
    <MainLayout>
      {/* HERO SECTION */}
      <section className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden rounded-[4rem] mb-20 shadow-2xl bg-zinc-900">
        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1920" className="absolute inset-0 w-full h-full object-cover opacity-50" alt="" />
        <div className="relative z-10 text-center px-6">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-10 italic">NEXUS Studio.</motion.h1 >
          <button onClick={() => shopRef.current?.scrollIntoView({behavior:'smooth'})} className="bg-white dark:bg-blue-500 text-black dark:text-white px-12 py-5 rounded-full font-black uppercase text-[10px] tracking-[0.3em] hover:scale-105 transition-all shadow-2xl">
            {t?.explore}
          </button>
        </div>
      </section>

      <div ref={shopRef} className="scroll-mt-24 min-h-screen px-4">
        {/* BUSCADOR VISIBLE */}
        <div className="max-w-2xl mx-auto mb-10 relative">
          <input 
            type="text" value={inputValue} 
            placeholder={t?.lang === 'es' ? "Buscar productos..." : "Search..."}
            className="w-full bg-transparent border-b-2 border-zinc-300 dark:border-zinc-800 py-8 text-3xl md:text-4xl font-black focus:border-blue-600 dark:focus:border-blue-400 outline-none text-center text-zinc-800 dark:text-white transition-colors"
            onChange={(e) => { setInputValue(e.target.value); setSelectedCategory('all'); }}
          />
          {isFetching && <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} className="absolute bottom-0 h-1 bg-blue-600" />}
        </div>

        {/* FILTROS CATEGORÍAS */}
        <div className="flex gap-3 overflow-x-auto pb-8 mb-16 no-scrollbar justify-start md:justify-center">
          <button onClick={() => setSelectedCategory('all')} className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === 'all' ? 'bg-black dark:bg-blue-500 text-white shadow-xl' : 'bg-gray-100 dark:bg-zinc-900 text-gray-400'}`}>Todos</button>
          {categories?.slice(0, 10).map((cat, i) => (
            <button key={i} onClick={() => {setSelectedCategory(cat.slug || cat); setInputValue('');}} className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === (cat.slug || cat) ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-lg' : 'bg-gray-100 dark:bg-zinc-900 text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-800'}`}>
              {cat.name || cat}
            </button>
          ))}
        </div>

        {/* GRID PRODUCTOS */}
        <div className="grid grid-cols-1 xs-classic:grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-14 pb-40">
          <AnimatePresence mode='popLayout'>
            {data?.products?.map(product => {
              const isFav = favorites.find(f => f.id === product.id);
              const override = productOverrides[product.id] || {};
              const displayTitle = override.title || product.title;
              const displayPrice = override.price || product.price;

              return (
                <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={product.id} className="group flex flex-col">
                  <div className="aspect-square bg-white dark:bg-zinc-900 rounded-[3.5rem] overflow-hidden mb-6 relative border border-zinc-50 dark:border-zinc-800 group-hover:shadow-2xl transition-all duration-700">
                    <Link to={`/product/${product.id}`}>
                      <img src={product.thumbnail} className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-700" alt="" />
                    </Link>
                    
                    {/* BOTÓN FAVORITOS CORREGIDO: El fondo es siempre blanco/translúcido */}
                    <button 
                      onClick={(e) => { e.preventDefault(); toggleFavorite(product); }} 
                      className="absolute top-8 right-8 p-4 rounded-full bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md shadow-lg hover:scale-110 transition-all z-10"
                    >
                      <IconHeart filled={isFav} />
                    </button>
                  </div>
                  
                  <div className="px-4 flex-1">
                    <StarRating rating={product.rating} />
                    <Link to={`/product/${product.id}`} className="block mt-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-tight truncate">{displayTitle}</h3>
                        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{displayPrice}€</span>
                      </div>
                    </Link>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-2">{product.category}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
};

export default CustomerShop;