import React from 'react';
import { useShop } from '../context/ShopContext';
import { useLang } from '../context/LanguageContext';
import MainLayout from '../layouts/MainLayout';
import StarRating from '../components/StarRating';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Favorites = () => {
  const { favorites, toggleFavorite, addToCart, setIsCartOpen } = useShop();
  const { t } = useLang();

  // Función para mover al carrito y abrirlo
  const handleMoveToCart = (product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <MainLayout>
      <div className="pt-10 pb-32 px-4">
        {/* Título Elegante */}
        <header className="mb-20">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter italic dark:text-white text-zinc-900"
          >
            {t.favs}.
          </motion.h1>
          <p className="text-zinc-400 font-medium mt-4 uppercase text-[10px] tracking-[0.3em]">
            Tu selección personal de NEXUS Pro
          </p>
        </header>

        {favorites.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-40 text-center border-2 border-dashed border-zinc-100 dark:border-zinc-800 rounded-[4rem]"
          >
            <p className="text-zinc-400 text-xl font-medium italic mb-10">{t.emptyFavs}</p>
            <Link to="/shop" className="bg-blue-600 text-white px-14 py-5 rounded-full font-black uppercase text-[10px] tracking-widest shadow-2xl shadow-blue-500/20 hover:bg-black transition-all">
              {t.explore}
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 xs-classic:grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-14">
            <AnimatePresence>
              {favorites.map(product => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={product.id} 
                  className="group flex flex-col"
                >
                  {/* Tarjeta Visual */}
                  <div className="aspect-square bg-white dark:bg-zinc-900 rounded-[3.5rem] overflow-hidden mb-8 relative border border-zinc-50 dark:border-zinc-800 shadow-sm group-hover:shadow-2xl transition-all duration-700">
                    <Link to={`/product/${product.id}`}>
                      <img 
                        src={product.thumbnail} 
                        className="w-full h-full object-contain p-14 group-hover:scale-110 transition-transform duration-700" 
                        alt={product.title} 
                      />
                    </Link>
                    
                    {/* Botón Eliminar (X sutil y elegante) */}
                    <button 
                      onClick={() => toggleFavorite(product)} 
                      className="absolute top-8 right-8 w-10 h-10 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md rounded-full flex items-center justify-center text-zinc-400 hover:text-red-500 shadow-lg transition-all z-10"
                    >
                      <span className="text-lg font-light">✕</span>
                    </button>
                  </div>

                  {/* Info del Producto */}
                  <div className="px-4 flex-1 flex flex-col">
                    <StarRating rating={product.rating} />
                    <Link to={`/product/${product.id}`} className="block mt-3 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-tight truncate">
                          {product.title}
                        </h3>
                        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                          {product.price}€
                        </span>
                      </div>
                    </Link>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-10">
                      {product.category}
                    </p>
                    
                    {/* Botón Acción Coherente con la tienda */}
                    <button 
                      onClick={() => handleMoveToCart(product)}
                      className="w-full mt-auto bg-zinc-900 dark:bg-blue-600 text-white py-6 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-xl active:scale-95"
                    >
                      Mover a la bolsa
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Favorites;