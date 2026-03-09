import React from 'react';
import { useShop } from '../context/ShopContext';
import MainLayout from '../layouts/MainLayout';
import { motion } from 'framer-motion';

const Orders = () => {
  const { orders } = useShop();

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto pt-10 pb-20 px-4">
        <h1 className="text-6xl font-black tracking-tighter italic mb-16 dark:text-white">Mis Tickets.</h1>
        
        {orders.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[3rem]">
            <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest text-center">No hay transacciones registradas</p>
          </div>
        ) : (
          <div className="space-y-10">
            {orders.map(order => (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={order.id} 
                className="bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl border dark:border-zinc-800 overflow-hidden"
              >
                <div className="p-8 border-b dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em]">{order.id}</p>
                    <p className="text-sm font-bold dark:text-white">{order.date} • {order.hour}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-green-500 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase">Pagado</span>
                  </div>
                </div>
                
                <div className="p-8 space-y-4">
                  {order.items.map(item => (
                    <div key={item.cartKey} className="flex justify-between items-center text-sm">
                      <span className="dark:text-zinc-300 font-medium">{item.qty}x {item.title}</span>
                      <span className="font-black dark:text-white">{(item.price * item.qty).toFixed(2)}€</span>
                    </div>
                  ))}
                </div>

                <div className="p-8 bg-zinc-900 text-white flex justify-between items-center">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-50">Total Facturado</p>
                  <p className="text-3xl font-black tracking-tighter">{order.total.toFixed(2)}€</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Orders;