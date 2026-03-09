import { createContext, useState, useContext, useEffect } from 'react';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavsOpen, setIsFavsOpen] = useState(false);

  // --- FUNCIÓN DE PERSISTENCIA SEGURA ---
  const getInitial = (key, fallback) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  };

  // --- 1. GESTIÓN DE PRODUCTOS (ADMIN OVERRIDES) ---
  const [productOverrides, setProductOverrides] = useState(() => getInitial('product_overrides_v10', {}));

  // --- 2. GESTIÓN DE EMPLEADOS (LOGIN Y HORARIOS) ---
  const [employees, setEmployees] = useState(() => getInitial('company_employees_v10', [
    { 
      id: 1, name: 'Michael Williams', username: 'michaelw', password: 'michaelwpass', role: 'worker',
      schedule: { L: '08-16', M: '08-16', X: '08-16', J: '08-16', V: '08-16', S: 'OFF', D: 'OFF' }
    },
    { 
      id: 2, name: 'Elena Garcia', username: 'elena', password: '123', role: 'worker',
      schedule: { L: '09-14', M: '09-14', X: '09-14', J: '09-14', V: '09-14', S: 'OFF', D: 'OFF' }
    }
  ]));

  // --- 3. GESTIÓN CORPORATIVA (STORES, COURSES, RULES, FAQS) ---
  const [stores, setStores] = useState(() => getInitial('company_stores_v10', [
    { id: 'madrid', city: 'Madrid Central', address: 'Gran Vía, 28, 28013 Madrid', map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.616641249767!2d-3.7059733!3d40.420173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287e0766104f%3A0x696803798939c366!2sGran%20V%C3%ADa%2C%20Madrid!5e0!3m2!1ses!2ses!4v1709810000000" },
    { id: 'bcn', city: 'Barcelona Studio', address: 'Passeig de Gràcia, 92, 08008 Barcelona', map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.1251910626353!2d2.1589139!3d41.3916538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a29367c3b999%3A0xc34614c9c22e4c4!2sPasseig%20de%20Gr%C3%A0cia%2C%20Barcelona!5e0!3m2!1ses!2ses!4v1709810000000" }
  ]));

  const [courses, setCourses] = useState(() => getInitial('company_courses_v10', [
    { id: 1, title: 'Atención al Cliente Premium', duration: '2h 30m', progress: 75, videoUrl: 'https://www.youtube.com/watch?v=is9S76uX0S0', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400' },
    { id: 2, title: 'Gestión de Stock Avanzada', duration: '4h 00m', progress: 10, videoUrl: 'https://www.youtube.com/watch?v=S0vH9Y3-7y8', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400' },
    { id: 3, title: 'Arquitectura Apple Silicon M4 Pro', duration: '1h 15m', progress: 0, videoUrl: 'https://www.youtube.com/watch?v=p6GIBx2u088', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400' }
  ]));

  const [rules, setRules] = useState(() => getInitial('company_rules_v10', [
    { id: 1, icon: '⌚', title: 'PUNTUALIDAD DE SISTEMA', desc: 'Todo el staff debe estar logueado 5 minutos antes de su turno.' },
    { id: 2, icon: '👔', title: 'DRESS CODE CORPORATIVO', desc: 'Uso de vestimenta minimalista en tonos oscuros o blancos.' },
    { id: 3, icon: '🔒', title: 'SEGURIDAD DE DATOS', desc: 'Prohibido compartir capturas del Control Center.' }
  ]));

  const [faqs, setFaqs] = useState(() => getInitial('company_faqs_v10', [
    { id: 1, q: '¿Cómo pido vacaciones?', a: 'Desde tu panel de Mi Espacio con 7 días de antelación.' },
    { id: 2, q: '¿Hay descuento de empleado?', a: 'Sí, un 25% en todo el catálogo.' }
  ]));

  // --- 4. GESTIÓN DE VENTAS Y OPINIONES ---
  const [orders, setOrders] = useState(() => getInitial('NEXUS_orders_v10', []));
  const [productReviews, setProductReviews] = useState(() => getInitial('product_reviews_v10', {}));

  // --- EFECTO DE GUARDADO AUTOMÁTICO ---
  useEffect(() => {
    const keys = {
      'product_overrides_v10': productOverrides,
      'company_employees_v10': employees,
      'company_stores_v10': stores,
      'company_courses_v10': courses,
      'company_rules_v10': rules,
      'company_faqs_v10': faqs,
      'NEXUS_orders_v10': orders,
      'product_reviews_v10': productReviews,
      'NEXUS_cart': cart,
      'NEXUS_favs': favorites
    };
    Object.entries(keys).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)));
  }, [productOverrides, employees, stores, courses, rules, faqs, orders, productReviews, cart, favorites]);

  // --- FUNCIONES DE ACCIÓN ---
  const updateProductGlobal = (id, field, value) => setProductOverrides(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  
  const addEmployee = (name, username) => setEmployees([...employees, { id: Date.now(), name, username: username.toLowerCase(), password: '123', role: 'worker', schedule: { L: 'OFF', M: 'OFF', X: 'OFF', J: 'OFF', V: 'OFF', S: 'OFF', D: 'OFF' } }]); 
  const updateDailySchedule = (id, day, val) => setEmployees(prev => prev.map(e => e.id === id ? { ...e, schedule: { ...e.schedule, [day]: val } } : e));
  const updateEmployeeData = (id, field, value) => setEmployees(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e));
  const removeEmployee = (id) => setEmployees(employees.filter(e => e.id !== id));
  
  const addStore = (store) => setStores([...stores, { ...store, id: Date.now() }]);
  const removeStore = (id) => setStores(stores.filter(s => s.id !== id));
  
  const addCourse = (c) => setCourses([...courses, { ...c, id: Date.now(), progress: 0 }]);
  const removeCourse = (id) => setCourses(courses.filter(c => c.id !== id));
  
  const addRule = (r) => setRules([...rules, { ...r, id: Date.now(), icon: '📋' }]);
  const removeRule = (id) => setRules(rules.filter(r => r.id !== id));

  const addFaq = (f) => setFaqs([...faqs, { ...f, id: Date.now() }]);
  const removeFaq = (id) => setFaqs(faqs.filter(f => f.id !== id));

  // --- LÓGICA DE CARRITO (CON TALLAS) ---
  const addToCart = (product, size = null) => {
    setCart(prev => {
      const cartKey = size ? `${product.id}-${size}` : `${product.id}`;
      const exists = prev.find(item => item.cartKey === cartKey);
      if (exists) return prev.map(item => item.cartKey === cartKey ? {...item, qty: item.qty + 1} : item);
      return [...prev, { ...product, cartKey, selectedSize: size, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (key, delta) => setCart(prev => prev.map(i => i.cartKey === key ? {...i, qty: Math.max(1, i.qty + delta)} : i));
  const removeFromCart = (key) => setCart(cart.filter(i => i.cartKey !== key));
  const toggleFavorite = (p) => setFavorites(prev => prev.find(f => f.id === p.id) ? prev.filter(f => f.id !== p.id) : [...prev, p]);

  const processCheckout = (total) => {
    const newOrder = {
      id: `TF-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString(),
      hour: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      total: total,
      status: 'Pagado'
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
  };

  const addProductReview = (productId, review) => {
    setProductReviews(prev => ({
      ...prev,
      [productId]: [ { ...review, id: Date.now() }, ...(prev[productId] || []) ]
    }));
  };

  return (
    <ShopContext.Provider value={{ 
      cart, favorites, isCartOpen, setIsCartOpen, isFavsOpen, setIsFavsOpen, updateQty, removeFromCart, toggleFavorite, addToCart, setCart,
      productOverrides, updateProductGlobal, employees, addEmployee, removeEmployee, updateDailySchedule, updateEmployeeData,
      stores, addStore, removeStore, courses, addCourse, removeCourse, rules, addRule, removeRule, faqs, addFaq, removeFaq, 
      orders, processCheckout, productReviews, addProductReview
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);