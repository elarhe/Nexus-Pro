import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  es: {
    lang: "es",
    shop: "Tienda", community: "Comunidad", offers: "Ofertas", locations: "Tiendas",
    profile: "Perfil", logout: "Salir", welcome: "NEXUS Studio.", explore: "Descubrir",
    addToBag: "Añadir a la bolsa", size: "Talla", total: "Total Estimado", confirm: "Pagar Pedido",
    admin: "Gestión", worker: "Horario",
     about: "Sobre Nosotros",
  ourStory: "Nuestra Historia",
  mission: "Misión y Valores",
  storyText: "Fundada en 2026, NEXUS Pro nació con la visión de redefinir la gestión de recursos corporativos a través del diseño de vanguardia y la tecnología de Apple Silicon."
  },
  en: {
    lang: "en",
    shop: "Store", community: "Community", offers: "Offers", locations: "Stores",
    profile: "Profile", logout: "Logout", welcome: "NEXUS Studio.", explore: "Explore",
    addToBag: "Add to bag", size: "Size", total: "Total Estimated", confirm: "Checkout",
    admin: "Admin", worker: "Schedule",
    about: "About Us",
  ourStory: "Our Story",
  mission: "Mission & Values",
  storyText: "Founded in 2026, NEXUS Pro was born with the vision of redefining corporate resource management through cutting-edge design and Apple Silicon technology."
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('es');
  const t = translations[lang];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);