import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { IconHeart, IconCart, IconUser, IconMinus, IconPlus, IconMenu } from '../utils/Icons';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import { Toaster, toast } from 'react-hot-toast';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLang();
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Estados de interfaz
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { 
    cart, favorites, isCartOpen, setIsCartOpen, 
    updateQty, removeFromCart, setCart, processCheckout 
  } = useShop();

  // --- LÓGICA DE PRECIOS Y ENVÍO ---
  const totalProducts = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipThreshold = 100;
  const isFreeShip = totalProducts >= shipThreshold;
  const shippingCost = isFreeShip ? 0 : 15;
  const finalTotal = totalProducts + shippingCost;
  
  const progress = Math.min((totalProducts / shipThreshold) * 100, 100);
  const remaining = Math.max(shipThreshold - totalProducts, 0);

  // Textos de seguridad
  const txtFreeShip = t?.freeShip || "¡Envío gratis!";
  const txtAway = t?.away || "Faltan";
  const txtForFree = t?.forFree || "para envío gratis";

  const handleExit = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${darkMode ? 'dark bg-black text-white' : 'bg-[#FBFBFB] text-zinc-900'}`}>
      <Toaster position="bottom-right" />
      
      {/* --- NAVBAR CON SAFE AREA PARA ANDROID --- */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-500 safe-padding-top">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex justify-between items-center">
          
          <div className="flex items-center gap-4 lg:gap-8">
            {/* MENÚ HAMBURGUESA (MÓVIL / ANDROID) */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="lg:hidden p-2 dark:text-white text-zinc-900"
            >
              <IconMenu />
            </button>

            <Link to="/" className="text-lg font-black tracking-tighter uppercase dark:text-white">
              NEXUS <span className="text-blue-600 dark:text-blue-400 italic">PRO</span>
            </Link>

            {/* MENÚ DESKTOP */}
            <div className="hidden lg:flex items-center gap-5 text-[9px] font-black uppercase tracking-widest">
              {(user?.role === 'user' || user?.role === 'admin') && (
                <>
                  <Link to="/shop" className={`${location.pathname === '/shop' ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-500 dark:text-zinc-400'} hover:text-blue-500 transition-colors`}>{t?.shop}</Link>
                  <Link to="/offers" className={`${location.pathname === '/offers' ? 'text-red-600' : 'text-red-500'} hover:text-red-700 transition-colors`}>{t?.offers}</Link>
                </>
              )}
              <Link to="/community" className={`${location.pathname === '/community' ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-500 dark:text-zinc-400'} hover:text-blue-600 transition-colors`}>{t?.community}</Link>
              <Link to="/locations" className={`${location.pathname === '/locations' ? 'text-blue-600' : 'text-zinc-500 dark:text-zinc-400'} hover:text-blue-600 transition-colors`}>{t?.locations}</Link>
              
              {(user?.role === 'worker' || user?.role === 'admin') && (
                <Link to="/training" className={`px-3 py-1 rounded-lg transition-all ${location.pathname === '/training' ? 'bg-blue-600 text-white' : 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100'}`}>📚 {t?.training}</Link>
              )}

              <Link to="/about" className={`${location.pathname === '/about' ? 'text-blue-600' : 'text-zinc-500 dark:text-zinc-400'} hover:text-blue-500 transition-colors`}>{t?.about}</Link>
              
              {user?.role === 'worker' && <Link to="/dashboard" className="bg-blue-600 text-white dark:bg-blue-500 px-3 py-1 rounded-lg shadow-lg text-[8px]">{t?.worker}</Link>}
              {user?.role === 'admin' && <Link to="/admin" className="bg-purple-600 text-white dark:bg-purple-500 px-3 py-1 rounded-lg shadow-lg text-[8px]">{t?.admin}</Link>}
            </div>
          </div>

          {/* ICONOS ACCIÓN */}
          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 dark:text-white text-xl">{darkMode ? '☀️' : '🌙'}</button>
            
            {user?.role === 'user' && (
              <>
                <Link to="/favs" className="relative p-2 dark:text-white hover:scale-110 transition-transform">
                  <IconHeart filled={favorites.length > 0} />
                </Link>
                <button onClick={() => setIsCartOpen(true)} className="relative p-2 dark:text-white hover:scale-110 transition-transform">
                  <IconCart />
                  {cart.length > 0 && <span className="absolute top-0 right-0 bg-blue-600 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">{cart.length}</span>}
                </button>
              </>
            )}

            <Link to="/profile" className="p-2 dark:text-white"><IconUser /></Link>
            <button onClick={handleExit} className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[10px] font-black px-4 py-2 rounded-full border border-red-100 dark:border-red-900/50 hover:bg-red-600 hover:text-white transition-all ml-2 hidden sm:block">SALIR</button>
          </div>
        </div>

        {/* --- MENÚ DESPLEGABLE (MÓVIL) --- */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="lg:hidden bg-white dark:bg-zinc-900 border-b dark:border-zinc-800 overflow-hidden">
              <div className="flex flex-col p-6 gap-6 text-xs font-black uppercase tracking-widest dark:text-white">
                <Link to="/shop" onClick={() => setIsMenuOpen(false)}>{t?.shop}</Link>
                <Link to="/offers" onClick={() => setIsMenuOpen(false)} className="text-red-500">{t?.offers}</Link>
                <Link to="/community" onClick={() => setIsMenuOpen(false)}>{t?.community}</Link>
                <Link to="/locations" onClick={() => setIsMenuOpen(false)}>{t?.locations}</Link>
                <Link to="/about" onClick={() => setIsMenuOpen(false)}>{t?.about}</Link>
                {(user?.role === 'worker' || user?.role === 'admin') && (
                  <>
                    <Link to="/training" onClick={() => setIsMenuOpen(false)} className="text-blue-600 italic">📚 {t?.training}</Link>
                    <Link to={user.role === 'admin' ? "/admin" : "/dashboard"} onClick={() => setIsMenuOpen(false)} className="text-blue-600 underline">Gestión Personal</Link>
                  </>
                )}
                <button onClick={handleExit} className="text-left text-red-500 pt-4 border-t dark:border-zinc-800">Cerrar Sesión</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- CONTENIDO CON MARGEN PARA LA NAVBAR --- */}
      <main className="pt-28 flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 transition-colors duration-500">
        {children}
      </main>

      <Footer />

      {/* --- MODAL BOLSA (CARRITO) --- */}
      <AnimatePresence>
        {isCartOpen && user?.role === 'user' && (
          <div className="fixed inset-0 z-[200] flex justify-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="relative w-full max-w-md bg-white dark:bg-zinc-950 h-full shadow-2xl p-8 md:p-10 flex flex-col border-l dark:border-zinc-800 transition-colors">
              <div className="flex justify-between items-center mb-6 pt-10">
                <h2 className="text-3xl font-black uppercase italic dark:text-white text-zinc-900">Bolsa.</h2>
                <button onClick={() => setIsCartOpen(false)} className="w-10 h-10 rounded-full bg-zinc-50 dark:bg-zinc-800 dark:text-white flex items-center justify-center font-bold">✕</button>
              </div>

              {/* Barra de progreso de envío gratis */}
              <div className="mb-10 bg-zinc-50 dark:bg-zinc-900 p-5 rounded-[2rem] border border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between items-end mb-3 text-[9px] font-black uppercase tracking-widest">
                  <p className={isFreeShip ? 'text-green-500' : 'text-zinc-500 dark:text-zinc-400'}>
                    {isFreeShip ? txtFreeShip : `${txtAway} ${remaining.toFixed(2)}€ ${txtForFree}`}
                  </p>
                  <span className="text-zinc-400">{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div animate={{ width: `${progress}%` }} className={`h-full transition-colors duration-500 ${isFreeShip ? 'bg-green-500' : 'bg-blue-600'}`} />
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {cart.length === 0 && <p className="text-zinc-400 text-center py-20 italic">Tu bolsa está vacía.</p>}
                {cart.map(item => (
                  <div key={item.cartKey} className="flex gap-4 items-center bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
                    <img src={item.thumbnail} className="w-16 h-16 object-contain bg-white rounded-2xl shadow-sm" alt="" />
                    <div className="flex-1">
                      <p className="text-xs font-bold dark:text-white text-zinc-900 truncate w-32">{item.title}</p>
                      {item.selectedSize && <p className="text-[9px] font-black text-blue-500 uppercase">Talla: {item.selectedSize}</p>}
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQty(item.cartKey, -1)} className="w-7 h-7 rounded-full border border-zinc-300 dark:border-zinc-600 dark:text-white flex items-center justify-center hover:bg-white dark:hover:bg-zinc-800"><IconMinus /></button>
                        <span className="text-xs font-bold dark:text-white">{item.qty}</span>
                        <button onClick={() => updateQty(item.cartKey, 1)} className="w-7 h-7 rounded-full border border-zinc-300 dark:border-zinc-600 dark:text-white flex items-center justify-center hover:bg-white dark:hover:bg-zinc-800"><IconPlus /></button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black dark:text-blue-400 text-blue-600">{(item.price * item.qty).toFixed(2)}€</p>
                      <button onClick={() => removeFromCart(item.cartKey)} className="text-[9px] text-red-500 font-black uppercase mt-2 underline">Eliminar</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800 mt-6 space-y-3">
                <div className="flex justify-between items-center px-2">
                  <span className="text-[10px] font-bold uppercase text-zinc-400">Subtotal</span>
                  <span className="text-sm font-bold dark:text-zinc-300 text-zinc-900">{totalProducts.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center px-2">
                  <span className="text-[10px] font-bold uppercase text-zinc-400">Gastos Envío</span>
                  <span className={`text-sm font-black ${isFreeShip ? 'text-green-500' : 'dark:text-white text-zinc-900'}`}>
                    {isFreeShip ? "GRATIS" : "15.00€"}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4 px-2 border-t dark:border-zinc-900">
                  <span className="text-xs font-black uppercase dark:text-white text-zinc-900">Total Pedido</span>
                  <span className="text-4xl font-black dark:text-blue-400 text-blue-600 tracking-tighter">{(totalProducts + shippingCost).toFixed(2)}€</span>
                </div>

                <button 
                  onClick={() => { processCheckout(finalTotal); setIsCartOpen(false); toast.success("Pedido realizado ✅"); navigate('/orders'); }} 
                  disabled={cart.length === 0} 
                  className="w-full bg-blue-600 dark:bg-blue-500 text-white py-6 mt-4 rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50 transition-all"
                >
                  {t?.confirm || "PAGAR PEDIDO"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MainLayout;