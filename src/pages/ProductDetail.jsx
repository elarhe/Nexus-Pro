import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/apiService';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import MainLayout from '../layouts/MainLayout';
import StarRating from '../components/StarRating';
import { motion, AnimatePresence } from 'framer-motion';
import { IconHeart, IconCart } from '../utils/Icons';
import { toast } from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLang();
  
  // Contexto Global
  const { 
    addToCart, toggleFavorite, favorites, 
    productOverrides, productReviews, addProductReview 
  } = useShop();
  
  // Estados Locales
  const [selectedSize, setSelectedSize] = useState(null);
  const [revText, setRevText] = useState("");
  const [activeImage, setActiveImage] = useState(null);

  // 1. Obtener datos del producto principal
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => apiService.getProductById(id),
  });

  // 2. Obtener productos relacionados (misma categoría)
  const { data: relatedData } = useQuery({
    queryKey: ['related', product?.category],
    queryFn: () => apiService.getProductsByCategory(product?.category),
    enabled: !!product?.category,
  });

  // Resetear estados cuando cambia el producto (al pulsar un recomendado)
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(null);
    setSelectedSize(null);
  }, [id]);

  if (isLoading) return <MainLayout><div className="p-40 text-center font-black animate-pulse dark:text-white uppercase tracking-widest">Cargando experiencia...</div></MainLayout>;
  if (error || !product) return <MainLayout><div className="p-40 text-center dark:text-white">Producto no encontrado</div></MainLayout>;

  // Sincronización con Admin
  const over = productOverrides[product.id] || {};
  const displayTitle = over.title || product.title;
  const displayPrice = over.price || product.price;
  const isFav = favorites.find(f => f.id === product.id);

  // Categorización para lógica extra
  const isClothing = ['mens-shirts', 'tops', 'womens-dresses', 'womens-shoes', 'mens-shoes'].includes(product.category);
  const isFood = ['groceries'].includes(product.category);

  const handleAdd = () => {
    if (isClothing && !selectedSize) {
      toast.error(t?.lang === 'es' ? "Elige una talla" : "Select a size", { style: { borderRadius: '20px' } });
      return;
    }
    addToCart(product, selectedSize);
    toast.success(t?.lang === 'es' ? "Añadido con éxito" : "Added successfully");
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!revText.trim()) return;
    addProductReview(product.id, {
      user: user?.username || 'Invitado',
      text: revText,
      date: new Date().toLocaleDateString()
    });
    setRevText("");
    toast.success("Gracias por tu opinión");
  };

  return (
    <MainLayout>
      {/* Transición de entrada de página */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: -20 }}
        className="max-w-7xl mx-auto pt-10 pb-40 px-4 md:px-6"
      >
        {/* BOTÓN VOLVER */}
        <button onClick={() => navigate(-1)} className="mb-12 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 hover:text-blue-500 transition-colors">
          ← {t?.lang === 'es' ? 'Regresar a la tienda' : 'Back to collection'}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-start">
          
          {/* COLUMNA IZQUIERDA: GALERÍA INTERACTIVA */}
          <div className="space-y-8">
            <div className="aspect-square bg-white dark:bg-zinc-900 rounded-[4rem] border dark:border-zinc-800 p-16 shadow-sm relative overflow-hidden group">
              <motion.img 
                key={activeImage || product.thumbnail}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={activeImage || product.thumbnail} 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-1000" 
              />
              {isFav && <div className="absolute top-10 left-10 text-3xl animate-bounce">❤️</div>}
            </div>
            
            {/* Selector de Miniaturas */}
            <div className="grid grid-cols-4 gap-4">
              {product.images?.slice(0, 4).map((img, i) => (
                <button 
                  key={i} onClick={() => setActiveImage(img)}
                  className={`aspect-square rounded-3xl overflow-hidden border-2 transition-all p-3 bg-white dark:bg-zinc-900
                    ${activeImage === img ? 'border-blue-600 scale-105 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-contain" alt="" />
                </button>
              ))}
            </div>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN DETALLADA */}
          <div className="flex flex-col h-full">
            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.5em] mb-4">NEXUS Edition</span>
            <h1 className="text-6xl font-black tracking-tighter text-zinc-900 dark:text-white mb-6 leading-[0.9]">{displayTitle}</h1>
            
            <div className="flex items-center gap-10 mb-10">
               <StarRating rating={product.rating} />
               <span className="text-4xl font-black dark:text-zinc-100 text-zinc-900">{displayPrice}€</span>
            </div>

            <p className="text-zinc-500 dark:text-zinc-400 text-xl font-medium leading-relaxed italic mb-12">
              "{product.description}"
            </p>

            {/* SECCIÓN ESPECIAL: ROPA */}
            {isClothing && (
              <div className="bg-zinc-100/50 dark:bg-zinc-900/50 p-10 rounded-[3rem] border dark:border-zinc-800 mb-10 shadow-inner">
                <div className="flex justify-between mb-6">
                  <h4 className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-widest">{t?.size}</h4>
                  <span className="text-[9px] font-bold text-zinc-400 uppercase underline cursor-pointer">Guía de tallas</span>
                </div>
                <div className="flex gap-4 mb-8">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button 
                      key={size} onClick={() => setSelectedSize(size)}
                      className={`w-16 h-16 rounded-2xl font-black transition-all border-2
                        ${selectedSize === size 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xl scale-110' 
                          : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:border-blue-300'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Material: 100% Algodón de alta densidad</p>
              </div>
            )}

            {/* SECCIÓN ESPECIAL: COMIDA */}
            {isFood && (
              <div className="bg-green-50/50 dark:bg-green-900/10 p-10 rounded-[3rem] border border-green-100 dark:border-green-900/20 mb-10">
                <h4 className="text-[10px] font-black uppercase text-green-600 dark:text-green-400 tracking-widest mb-6">Información de Producto</h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b dark:border-zinc-800 pb-3">
                    <span className="text-xs font-bold text-zinc-500 uppercase">Vencimiento</span>
                    <span className="text-xs font-black dark:text-white">Diciembre 2026</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-zinc-400 uppercase block mb-3">Ingredientes / Sellos</span>
                    <div className="flex flex-wrap gap-2">
                      {['Bio', 'Sin Gluten', 'Vegano', 'Eco-Pack'].map(label => (
                        <span key={label} className="px-4 py-1.5 bg-white dark:bg-zinc-800 border dark:border-zinc-700 rounded-full text-[9px] font-black uppercase text-green-600 shadow-sm">{label}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ACCIONES PRINCIPALES */}
            <div className="mt-auto flex gap-5">
               <button 
                  onClick={handleAdd}
                  className="flex-1 bg-zinc-900 dark:bg-blue-600 text-white py-7 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] hover:bg-blue-600 transition-all shadow-2xl active:scale-95 shadow-blue-500/10"
               >
                 {t?.addToBag}
               </button>
               <button 
                  onClick={() => toggleFavorite(product)} 
                  className={`w-24 rounded-[2rem] flex items-center justify-center border transition-all 
                    ${isFav ? 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800 text-red-500' : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-300 hover:text-red-400'}`}
               >
                 <span className="text-3xl">{isFav ? '❤️' : '♡'}</span>
               </button>
            </div>
          </div>
        </div>

        {/* --- PRODUCTOS RECOMENDADOS (ALTO IMPACTO) --- */}
        <div className="mt-40">
          <h3 className="text-3xl font-black mb-12 tracking-tighter italic dark:text-white text-zinc-900 uppercase">Te puede interesar.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {relatedData?.products?.filter(p => p.id !== product.id).slice(0, 4).map(item => (
              <Link key={item.id} to={`/product/${item.id}`} className="group flex flex-col">
                <div className="aspect-square bg-white dark:bg-zinc-900 rounded-[3rem] overflow-hidden mb-6 border dark:border-zinc-800 group-hover:shadow-2xl transition-all p-10">
                  <img src={item.thumbnail} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" alt="" />
                </div>
                <h4 className="font-bold text-sm dark:text-white text-zinc-900 truncate">{item.title}</h4>
                <p className="text-blue-600 dark:text-blue-400 font-black mt-2">{item.price}€</p>
              </Link>
            ))}
          </div>
        </div>

        {/* --- SECCIÓN DE RESEÑAS --- */}
        <div className="mt-40 pt-24 border-t dark:border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div>
              <h3 className="text-4xl font-black mb-6 tracking-tighter dark:text-white italic uppercase leading-none">Opiniones del Equipo.</h3>
              <p className="text-zinc-400 font-medium mb-10 leading-relaxed text-sm">Comparte tu experiencia técnica o personal con este producto del catálogo.</p>
              
              <form onSubmit={submitReview} className="space-y-4">
                <textarea 
                  value={revText} onChange={(e) => setRevText(e.target.value)}
                  placeholder="Escribe tu reseña corporativa..."
                  className="w-full h-40 p-8 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] outline-none focus:ring-2 focus:ring-blue-500 dark:text-white text-sm transition-all resize-none"
                  required
                />
                <button type="submit" className="w-full bg-zinc-900 dark:bg-zinc-800 dark:text-white py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Enviar Reseña</button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-8">
              <AnimatePresence initial={false}>
                {(!productReviews[product.id] || productReviews[product.id].length === 0) ? (
                  <div className="py-20 text-center bg-zinc-50 dark:bg-zinc-900/30 rounded-[4rem] border-2 border-dashed border-zinc-100 dark:border-zinc-800">
                    <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest italic">Aún no hay valoraciones</p>
                  </div>
                ) : (
                  productReviews[product.id].map(rev => (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} key={rev.id} className="p-10 bg-white dark:bg-zinc-900/50 rounded-[3.5rem] border border-zinc-50 dark:border-zinc-800 shadow-sm transition-all hover:shadow-md">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center font-black text-blue-600 text-xs">
                            {rev.user.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-[11px] font-black dark:text-blue-400 text-zinc-900 uppercase tracking-widest">@{rev.user}</span>
                        </div>
                        <span className="text-[9px] text-zinc-400 font-bold uppercase">{rev.date}</span>
                      </div>
                      <p className="text-lg font-medium dark:text-zinc-300 text-zinc-700 leading-relaxed italic">"{rev.text}"</p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </MainLayout>
  );
};

export default ProductDetail;