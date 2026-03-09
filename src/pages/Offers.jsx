import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useShop } from '../context/ShopContext';
import { useLang } from '../context/LanguageContext';
import MainLayout from '../layouts/MainLayout';
import StarRating from '../components/StarRating';
import { motion } from 'framer-motion';
import { IconHeart } from '../utils/Icons';

const Offers = () => {
  const { t } = useLang();
  const { addToCart, toggleFavorite, favorites, productOverrides } = useShop();

  const { data, isLoading } = useQuery({ queryKey: ['products'], queryFn: apiService.getProducts });

  // LÓGICA DE FILTRADO SINCRONIZADA CON EL ADMIN
  const offerProducts = data?.products?.filter(p => {
    const override = productOverrides[p.id];
    if (override?.isOffer === true) return true; // Forzado por Admin
    if (override?.isOffer === false) return false; // Quitado por Admin
    return p.discountPercentage > 15; // Por defecto API
  }) || [];

  if (isLoading) return <MainLayout><div className="p-20 text-center font-black animate-pulse dark:text-white uppercase tracking-widest">Filtrando mejores precios...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="pt-10 px-4">
        <section className="relative bg-red-600 rounded-[3.5rem] p-12 md:p-24 text-center mb-20 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter italic mb-4">SALE.</h1>
          <p className="font-bold uppercase tracking-[0.4em] text-[10px] opacity-90">Exclusive Digital Deals</p>
        </section>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 pb-40">
          {offerProducts.map(product => {
            const isFav = favorites.find(f => f.id === product.id);
            const override = productOverrides[product.id];
            const currentPrice = override?.price || product.price;
            
            return (
              <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={product.id} className="group flex flex-col">
                <div className="aspect-square bg-white dark:bg-zinc-900 rounded-[3.5rem] overflow-hidden mb-6 relative border border-zinc-100 dark:border-zinc-800 shadow-sm group-hover:shadow-xl transition-all duration-700">
                  <Link to={`/product/${product.id}`}>
                    <img src={product.thumbnail} className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform" alt="" />
                  </Link>
                  <span className="absolute top-8 left-8 bg-red-600 text-white text-[10px] font-black px-4 py-2 rounded-full z-10 shadow-lg">OFFER</span>
                  <button onClick={() => toggleFavorite(product)} className={`absolute top-8 right-8 p-4 rounded-full shadow-lg z-10 transition-all ${isFav ? 'bg-white text-red-500' : 'bg-white/80 text-gray-300'}`}>
                    <IconHeart filled={isFav} />
                  </button>
                </div>
                <div className="px-4">
                  <StarRating rating={product.rating} />
                  <Link to={`/product/${product.id}`} className="block mt-3 group-hover:text-red-600 transition-colors">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate">{override?.title || product.title}</h3>
                    <p className="text-2xl font-black text-red-600 mt-2">{currentPrice}€</p>
                  </Link>
                  <button onClick={() => addToCart(product)} className="w-full mt-6 bg-zinc-900 dark:bg-zinc-800 text-white py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all shadow-xl active:scale-95">Añadir</button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
};

export default Offers;