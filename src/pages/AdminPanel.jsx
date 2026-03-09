import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { apiService } from '../services/apiService';
import { useShop } from '../context/ShopContext';
import { useTheme } from '../context/ThemeContext';
import MainLayout from '../layouts/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const AdminPanel = () => {
  // --- ESTADOS DE NAVEGACIÓN INTERNA ---
  const [activeTab, setActiveTab] = useState('stats'); // stats | inventory | employees | corporate
  const [corpSubTab, setCorpSubTab] = useState('stores'); // stores | courses | rules | faq
  
  const { darkMode } = useTheme();
  const { 
    productOverrides, updateProductGlobal, 
    employees, addEmployee, removeEmployee, updateDailySchedule, updateEmployeeData,
    stores, addStore, removeStore, 
    courses, addCourse, removeCourse, 
    rules, addRule, removeRule, 
    faqs, addFaq, removeFaq 
  } = useShop();

  // --- OBTENCIÓN DE DATOS (API) ---
  const { data, isLoading } = useQuery({ 
    queryKey: ['adminProducts'], 
    queryFn: apiService.getProducts 
  });

  const products = data?.products || [];
  const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  // --- LÓGICA DE ANALYTICS ---
  const activeOffersCount = products.filter(p => {
    const over = productOverrides[p.id];
    if (over?.isOffer === true) return true;
    if (over?.isOffer === false) return false;
    return p.discountPercentage > 15;
  }).length;

  const totalInventoryValue = products.reduce((acc, p) => {
    const price = productOverrides[p.id]?.price || p.price;
    return acc + (price * p.stock);
  }, 0);

  const chartData = products.slice(0, 8).map(p => ({
    name: p.title.substring(0, 10),
    stock: p.stock
  }));

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    value: categoryCounts[cat]
  }));

  // --- CLASES DE ESTILO REUTILIZABLES ---
  const inputClass = "w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl outline-none text-zinc-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all";
  
  const getShiftStyle = (val) => {
    const isOff = !val || val.toUpperCase() === 'OFF' || val === '-';
    return isOff 
      ? 'text-zinc-400 dark:text-zinc-600 bg-zinc-50 dark:bg-zinc-900' 
      : 'text-blue-600 dark:text-blue-400 font-black bg-blue-50/50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/50';
  };

  if (isLoading) return <MainLayout><div className="h-[60vh] flex items-center justify-center font-black animate-pulse dark:text-white uppercase tracking-[0.5em]">System Accessing...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="pt-10 pb-40 px-4">
        
        {/* --- CABECERA Y NAVEGACIÓN PRINCIPAL --- */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
          <div>
            <h1 className="text-6xl font-black tracking-tighter dark:text-white text-zinc-900 uppercase italic leading-none">
              Control <span className="text-blue-600 dark:text-blue-400">Center.</span>
            </h1>
            <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-3 italic">Panel de Gestión Integral NEXUS Pro</p>
          </div>

          <div className="bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-[1.8rem] flex gap-2 w-full lg:w-auto overflow-x-auto shadow-inner border dark:border-zinc-800">
            {[
              { id: 'stats', label: '📊 Analytics' },
              { id: 'inventory', label: '📦 Inventario' },
              { id: 'employees', label: '👥 Personal' },
              { id: 'corporate', label: '🏢 Empresa' }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-3.5 rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap
                  ${activeTab === tab.id 
                    ? 'bg-white dark:bg-zinc-800 shadow-xl dark:text-white text-zinc-900 scale-105' 
                    : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          
          {/* --- SECCIÓN 1: ANALYTICS --- */}
          {activeTab === 'stats' && (
            <motion.div key="stats" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] border dark:border-zinc-800 shadow-sm text-center">
                  <p className="text-[9px] font-black text-red-500 uppercase tracking-widest mb-2">Ofertas en Vivo</p>
                  <p className="text-5xl font-black dark:text-white">{activeOffersCount}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] border dark:border-zinc-800 shadow-sm text-center">
                  <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-2">Plantilla Staff</p>
                  <p className="text-5xl font-black dark:text-white">{employees.length}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 md:col-span-2 p-8 rounded-[3rem] border dark:border-zinc-800 shadow-sm flex flex-col justify-center text-center md:text-left">
                  <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-2">Valoración Activos Almacén</p>
                  <p className="text-5xl font-black dark:text-white tracking-tighter">{totalInventoryValue.toLocaleString('es-ES')}€</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-10 rounded-[4rem] shadow-xl border dark:border-zinc-800 h-[450px]">
                  <h3 className="text-[10px] font-black uppercase text-zinc-400 mb-10 tracking-[0.4em]">Monitorización de Stock</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" hide />
                      <Tooltip contentStyle={{borderRadius: '20px', border: 'none', backgroundColor: darkMode ? '#18181b' : '#fff', color: darkMode ? '#fff' : '#000'}} />
                      <Bar dataKey="stock" radius={[12, 12, 12, 12]} barSize={45}>
                        {chartData.map((e, i) => <Cell key={i} fill={e.stock < 30 ? '#ef4444' : '#2563eb'} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-10 rounded-[4rem] shadow-xl border dark:border-zinc-800 flex flex-col items-center justify-center">
                  <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-8">Distribución por Categoría</p>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value">
                        {pieData.map((e, i) => <Cell key={i} fill={['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'][i % 4]} stroke="none" />)}
                      </Pie>
                      <Tooltip contentStyle={{borderRadius: '15px', border: 'none'}} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- TAB 2: INVENTARIO (EDICIÓN) --- */}
          {activeTab === 'inventory' && (
            <motion.div key="inv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-zinc-950 rounded-[3.5rem] overflow-hidden border dark:border-zinc-800 shadow-2xl">
              <table className="w-full text-left">
                <thead className="bg-zinc-50 dark:bg-zinc-900 text-[10px] font-black uppercase text-zinc-400 border-b dark:border-zinc-800">
                  <tr><th className="p-8 tracking-widest">Referencia (Click para editar)</th><th className="p-8 tracking-widest">Precio (€)</th><th className="p-8 tracking-widest text-right">Promoción</th></tr>
                </thead>
                <tbody className="divide-y dark:divide-zinc-900">
                  {products.map(p => {
                    const over = productOverrides[p.id] || {};
                    const isOffer = over.isOffer ?? p.discountPercentage > 15;
                    return (
                      <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="p-8">
                          <input 
                            className="bg-transparent font-bold dark:text-white text-zinc-900 outline-none focus:text-blue-500 w-full" 
                            defaultValue={over.title || p.title} 
                            onBlur={(e) => { updateProductGlobal(p.id, 'title', e.target.value); toast.success("Nombre actualizado"); }} 
                          />
                        </td>
                        <td className="p-8">
                          <input 
                            type="number" 
                            className="bg-transparent font-black text-blue-600 dark:text-blue-400 outline-none w-24 text-xl" 
                            defaultValue={over.price || p.price} 
                            onBlur={(e) => { updateProductGlobal(p.id, 'price', parseFloat(e.target.value)); toast.success("Precio actualizado"); }} 
                          />
                        </td>
                        <td className="p-8 text-right">
                          <button 
                            onClick={() => { updateProductGlobal(p.id, 'isOffer', !isOffer); toast.success("Estado cambiado"); }} 
                            className={`px-6 py-2 rounded-full text-[9px] font-black uppercase transition-all ${isOffer ? 'bg-red-500 text-white shadow-lg' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'}`}
                          >
                            {isOffer ? '🔥 OFERTA' : 'NORMAL'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* --- TAB 3: PERSONAL Y CUADRANTE --- */}
          {activeTab === 'employees' && (
            <motion.div key="emp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              <div className="bg-blue-600 p-12 rounded-[4rem] text-white shadow-2xl flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1"><h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">Alta de Personal.</h3><p className="text-xs opacity-70 font-bold uppercase tracking-widest mt-4">Nuevas credenciales para el sistema</p></div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const d = new FormData(e.target);
                  addEmployee(d.get('name'), d.get('user'));
                  e.target.reset();
                  toast.success("Empleado registrado. Pass: 123");
                }} className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                  <input name="name" placeholder="Nombre completo" className="p-5 bg-white/10 rounded-2xl outline-none border border-white/20 placeholder:text-white/40 text-white font-bold" required />
                  <input name="user" placeholder="Username" className="p-5 bg-white/10 rounded-2xl outline-none border border-white/20 placeholder:text-white/40 text-white font-bold" required />
                  <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">Registrar</button>
                </form>
              </div>

              <div className="bg-white dark:bg-zinc-950 rounded-[4rem] border dark:border-zinc-800 shadow-2xl overflow-hidden">
                <div className="p-10 border-b dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 flex justify-between items-center"><h3 className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.5em]">Cuadrante Semanal Operativo</h3></div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[1200px]">
                    <thead className="bg-zinc-50 dark:bg-zinc-900 text-[9px] font-black uppercase text-zinc-500">
                      <tr>
                        <th className="p-10 w-80">Perfil / Seguridad</th>
                        {DAYS.map(d => <th key={d} className="p-4 text-center">{d}</th>)}
                        <th className="p-10 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y dark:divide-zinc-900">
                      {employees.map(emp => (
                        <tr key={emp.id} className="group hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 transition-all">
                          <td className="p-10 text-left">
                            <input className="bg-transparent font-black dark:text-white text-zinc-900 uppercase tracking-tighter text-lg outline-none focus:text-blue-600 w-full" defaultValue={emp.name} onBlur={(e) => updateEmployeeData(emp.id, 'name', e.target.value)} />
                            <div className="mt-3 space-y-1 text-left">
                                <div className="flex items-center gap-2"><span className="text-[9px] font-black text-blue-500 uppercase">User:</span><input className="bg-transparent text-[10px] text-zinc-400 font-bold outline-none" defaultValue={emp.username} onBlur={(e) => updateEmployeeData(emp.id, 'username', e.target.value)} /></div>
                                <div className="flex items-center gap-2"><span className="text-[9px] font-black text-red-500 uppercase">Pass:</span><input className="bg-transparent text-[10px] text-zinc-400 font-bold outline-none" defaultValue={emp.password || '123'} onBlur={(e) => updateEmployeeData(emp.id, 'password', e.target.value)} /></div>
                            </div>
                          </td>
                          {DAYS.map(day => (
                            <td key={day} className="p-2">
                              <input 
                                className={`w-full p-4 rounded-2xl text-center text-[11px] border-2 border-transparent focus:border-blue-500 transition-all outline-none ${getShiftStyle(emp.schedule[day])}`} 
                                defaultValue={emp.schedule[day]} 
                                onBlur={(e) => { updateDailySchedule(emp.id, day, e.target.value); toast.success("Horario actualizado"); }} 
                                placeholder="OFF" 
                              />
                            </td>
                          ))}
                          <td className="p-10 text-right"><button onClick={() => { if(confirm('¿Baja definitiva?')) removeEmployee(emp.id); }} className="text-red-500 font-black text-[9px] uppercase underline opacity-0 group-hover:opacity-100 transition-all">Eliminar</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- TAB 4: EMPRESA (CMS) --- */}
          {activeTab === 'corporate' && (
            <motion.div key="corp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar">
                {['stores', 'courses', 'rules', 'faq'].map(sub => (
                  <button key={sub} onClick={() => setCorpSubTab(sub)} className={`px-10 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${corpSubTab === sub ? 'bg-zinc-900 dark:bg-white dark:text-black text-white shadow-lg' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'}`}>{sub}</button>
                ))}
              </div>

              <div className="bg-white dark:bg-zinc-950 p-12 rounded-[4rem] border dark:border-zinc-800 shadow-2xl text-left">
                {/* TIENDAS */}
                {corpSubTab === 'stores' && (
                  <>
                    <h2 className="text-3xl font-black uppercase italic mb-10 dark:text-white text-zinc-900">Global Network</h2>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const d = new FormData(e.target);
                      addStore({ city: d.get('city'), address: d.get('addr'), map: d.get('map') });
                      e.target.reset();
                      toast.success("Sede añadida");
                    }} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
                      <input name="city" placeholder="Ciudad" className={inputClass} required />
                      <input name="addr" placeholder="Dirección" className={inputClass} required />
                      <input name="map" placeholder="Embed URL" className={inputClass} required />
                      <button className="bg-blue-600 text-white font-black uppercase text-[10px] rounded-2xl hover:bg-black transition-all">Añadir</button>
                    </form>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {stores.map(s => (
                        <div key={s.id} className="p-8 bg-zinc-50 dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 flex justify-between items-center group">
                          <div><p className="font-black dark:text-white text-zinc-900 uppercase tracking-tighter">{s.city}</p><p className="text-[10px] text-zinc-400">{s.address}</p></div>
                          <button onClick={() => removeStore(s.id)} className="text-red-500 text-[10px] font-black opacity-0 group-hover:opacity-100 transition-all">BORRAR</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* CURSOS */}
                {corpSubTab === 'courses' && (
                  <>
                    <h2 className="text-3xl font-black uppercase italic mb-10 dark:text-white text-zinc-900">Academy</h2>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const d = new FormData(e.target);
                      addCourse({ title: d.get('title'), videoUrl: d.get('url'), img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400', duration: '2h' });
                      e.target.reset();
                      toast.success("Curso publicado");
                    }} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                      <input name="title" placeholder="Título" className={inputClass} required />
                      <input name="url" placeholder="YouTube URL" className={inputClass} required />
                      <button className="bg-blue-600 text-white font-black uppercase text-[10px] rounded-2xl">Publicar</button>
                    </form>
                    <div className="space-y-4">
                      {courses.map(c => (
                        <div key={c.id} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-[2rem] flex justify-between items-center group">
                          <span className="font-bold text-sm dark:text-white text-zinc-900 uppercase tracking-tighter">{c.title}</span>
                          <button onClick={() => removeCourse(c.id)} className="text-red-500 text-[10px] font-black opacity-0 group-hover:opacity-100">ELIMINAR</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* NORMAS */}
                {corpSubTab === 'rules' && (
                  <>
                    <h2 className="text-3xl font-black uppercase italic mb-10 dark:text-white text-zinc-900">Guidelines</h2>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const d = new FormData(e.target);
                      addRule({ title: d.get('t').toUpperCase(), desc: d.get('d') });
                      e.target.reset();
                      toast.success("Norma publicada");
                    }} className="space-y-4 mb-12">
                      <input name="t" placeholder="Título Norma" className={inputClass} required />
                      <textarea name="d" placeholder="Descripción de la norma..." className={inputClass} required />
                      <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg">Publicar Norma</button>
                    </form>
                    <div className="space-y-4">
                      {rules.map(r => (
                        <div key={r.id} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-[2rem] border dark:border-zinc-800 flex justify-between items-center group">
                          <div><p className="font-black text-xs uppercase dark:text-white text-zinc-900">{r.title}</p><p className="text-[10px] text-zinc-400 mt-1 italic">{r.desc}</p></div>
                          <button onClick={() => removeRule(r.id)} className="text-red-500 text-[10px] font-black opacity-0 group-hover:opacity-100">BORRAR</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* FAQ */}
                {corpSubTab === 'faq' && (
                  <>
                    <h2 className="text-3xl font-black uppercase italic mb-10 dark:text-white text-zinc-900">Knowledge Base</h2>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const d = new FormData(e.target);
                      addFaq({ q: d.get('q'), a: d.get('a') });
                      e.target.reset();
                      toast.success("FAQ añadida");
                    }} className="space-y-4 mb-12">
                      <input name="q" placeholder="Pregunta" className={inputClass} required />
                      <textarea name="a" placeholder="Respuesta" className={inputClass} required />
                      <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg">Añadir Pregunta</button>
                    </form>
                    <div className="space-y-4">
                      {faqs.map(f => (
                        <div key={f.id} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-[2rem] border dark:border-zinc-800 flex justify-between items-center group">
                          <div><p className="font-black text-xs uppercase dark:text-white text-zinc-900">{f.q}</p><p className="text-[10px] text-zinc-400 mt-1 italic">{f.a}</p></div>
                          <button onClick={() => removeFaq(f.id)} className="text-red-500 text-[10px] font-black opacity-0 group-hover:opacity-100">BORRAR</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
};

export default AdminPanel;