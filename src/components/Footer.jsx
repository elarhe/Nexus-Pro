import React from 'react';

const Footer = () => (
  <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 px-6 mt-20 transition-colors duration-500">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-xl font-black tracking-tighter mb-4 uppercase dark:text-white">
          NEXUS <span className="text-blue-600 italic">Pro</span>
        </h3>
        <p className="text-gray-400 dark:text-gray-500 text-sm max-w-xs leading-relaxed font-medium">
          La plataforma definitiva para la gestión de recursos corporativos. Diseñado para la potencia del MacBook M4 Pro.
        </p>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-900 dark:text-white mb-6">Explorar</h4>
        <ul className="space-y-4 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-tighter">
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Colecciones</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Soporte IT</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Privacidad</li>
        </ul>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-900 dark:text-white mb-6">Social</h4>
        <ul className="space-y-4 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-tighter">
          <li className="hover:text-blue-600 cursor-pointer transition-colors">Instagram</li>
          <li className="hover:text-blue-600 cursor-pointer transition-colors">LinkedIn</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-gray-50 dark:border-gray-900 pt-8 flex justify-between items-center">
      <p className="text-[10px] font-bold text-gray-300 dark:text-gray-600 uppercase tracking-widest">© 2026 Elena Dev. Proyecto Final.</p>
      <div className="flex gap-4 items-center">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <p className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">Server Online</p>
      </div>
    </div>
  </footer>
);

export default Footer;