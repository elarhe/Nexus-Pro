import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useLang } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLang();
  const { employees } = useShop();
  
  const myEmployeeData = employees.find(e => e.username === user.username);
  
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem(`requests_${user.username}`);
    return saved ? JSON.parse(saved) : [];
  });

  // Estado para el calendario mensual
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateForVacation, setSelectedDateForVacation] = useState(null);

  useEffect(() => {
    localStorage.setItem(`requests_${user.username}`, JSON.stringify(requests));
  }, [requests, user.username]);

  const DAYS_MAP = { L: 'Lun', M: 'Mar', X: 'Mié', J: 'Jue', V: 'Vie', S: 'Sáb', D: 'Dom' };
  const WEEK_DAYS_INDEX = ['D', 'L', 'M', 'X', 'J', 'V', 'S']; // 0 = Domingo en JS

  // --- LÓGICA CALENDARIO MENSUAL ---
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('es-ES', { month: 'long' });

  const handleDayClick = (day) => {
    const fullDate = `${day} de ${monthName}`;
    setSelectedDateForVacation(fullDate);
    toast(`Has seleccionado el ${day} para gestionar`, { icon: '📅' });
  };

  const handleSendRequest = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const newReq = {
      id: Date.now(),
      type: d.get('type'),
      desc: d.get('desc'),
      date: new Date().toLocaleDateString(),
      status: 'Pendiente'
    };
    setRequests([newReq, ...requests]);
    setSelectedDateForVacation(null);
    e.target.reset();
    toast.success("Solicitud enviada");
  };

  return (
    <MainLayout>
      <div className="pt-10 pb-32 max-w-7xl mx-auto px-4">
        
        {/* CABECERA */}
        <header className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-7xl font-black tracking-tighter dark:text-white text-zinc-900 uppercase italic leading-none"
            >
              Mi <span className="text-blue-600 dark:text-blue-400">Espacio.</span>
            </motion.h1>
            <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-4 ml-2">
              Status: <span className="text-green-500">En línea</span> • {user.firstName} {user.lastName}
            </p>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border dark:border-zinc-800 shadow-xl flex items-center gap-6">
             <div className="text-right">
                <p className="text-[10px] font-black text-zinc-400 uppercase">Jornada Hoy</p>
                <p className="text-lg font-black dark:text-white">{myEmployeeData?.schedule[WEEK_DAYS_INDEX[new Date().getDay()]] || 'OFF'}</p>
             </div>
             <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-xl">🕒</div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* COLUMNA IZQUIERDA (8/12): HORARIOS Y CALENDARIO */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* 1. HORARIO SEMANAL REDISEÑADO */}
            <section className="bg-white dark:bg-zinc-900 p-10 rounded-[3.5rem] shadow-2xl border dark:border-zinc-800">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-10">Frecuencia Semanal</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {Object.keys(DAYS_MAP).map((dayKey) => {
                  const shift = myEmployeeData?.schedule[dayKey] || 'OFF';
                  const isOff = shift.toUpperCase() === 'OFF';
                  return (
                    <div key={dayKey} className={`p-6 rounded-[2.5rem] text-center border transition-all ${isOff ? 'bg-zinc-50 dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 opacity-40' : 'bg-blue-600 text-white border-blue-500 shadow-xl shadow-blue-500/20'}`}>
                      <p className="text-[9px] font-black uppercase opacity-60 mb-2">{DAYS_MAP[dayKey]}</p>
                      <p className="text-sm font-black tracking-tighter">{shift}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 2. CALENDARIO MENSUAL DE ALTO NIVEL */}
            <section className="bg-white dark:bg-zinc-900 p-10 rounded-[4rem] shadow-2xl border dark:border-zinc-800">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Cuadrante {monthName}</h3>
                <div className="flex gap-2">
                   <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth()-1)))} className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:bg-blue-600 hover:text-white transition-all">←</button>
                   <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth()+1)))} className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:bg-blue-600 hover:text-white transition-all">→</button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {WEEK_DAYS_INDEX.map(d => (
                  <div key={d} className="text-center p-2 text-[9px] font-black text-zinc-300 dark:text-zinc-600 uppercase">{d}</div>
                ))}
                
                {/* Días vacíos al inicio */}
                {[...Array(firstDayOfMonth)].map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square opacity-0"></div>
                ))}

                {/* Días del mes */}
                {[...Array(daysInMonth(currentDate.getFullYear(), currentDate.getMonth()))].map((_, i) => {
                  const dayNum = i + 1;
                  const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayNum);
                  const dayNameKey = WEEK_DAYS_INDEX[date.getDay()]; // L, M, X...
                  const shift = myEmployeeData?.schedule[dayNameKey] || 'OFF';
                  const isOff = shift.toUpperCase() === 'OFF';
                  const isToday = new Date().toDateString() === date.toDateString();

                  return (
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      onClick={() => handleDayClick(dayNum)}
                      key={dayNum}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative border transition-all
                        ${isToday ? 'ring-2 ring-blue-600 ring-offset-4 dark:ring-offset-black' : ''}
                        ${isOff ? 'bg-zinc-50 dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800' : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 shadow-sm'}
                      `}
                    >
                      <span className={`text-xs font-bold ${isOff ? 'text-zinc-300' : 'text-zinc-900 dark:text-white'}`}>{dayNum}</span>
                      {!isOff && <span className="text-[7px] font-black text-blue-500 uppercase mt-1">{shift}</span>}
                      {isToday && <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-600 rounded-full"></div>}
                    </motion.button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA (4/12): GESTIÓN Y SOLICITUDES */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* FORMULARIO GESTIÓN */}
            <section className="bg-white dark:bg-zinc-900 p-10 rounded-[3.5rem] shadow-xl border dark:border-zinc-800 sticky top-28">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-8">Solicitud de Trámite</h3>
              
              <form onSubmit={handleSendRequest} className="space-y-6">
                {/* Feedback de fecha seleccionada */}
                <AnimatePresence>
                  {selectedDateForVacation && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                      className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-800 mb-4"
                    >
                      <p className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase">Fecha Seleccionada</p>
                      <p className="text-xs font-bold dark:text-white">{selectedDateForVacation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-zinc-400 ml-2">Tipo de Gestión</label>
                  <select name="type" className="w-full p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none font-bold text-xs uppercase dark:text-white transition-all focus:border-blue-600">
                    <option value="Vacaciones">🏝️ Vacaciones</option>
                    <option value="Baja">🏥 Parte Médico</option>
                    <option value="Incidencia">⚠️ Incidencia</option>
                    <option value="Doblaje">🔄 Cambio Turno</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase text-zinc-400 ml-2">Descripción / Motivo</label>
                  <textarea 
                    name="desc" 
                    defaultValue={selectedDateForVacation ? `Solicito vacaciones para el día ${selectedDateForVacation}` : ""}
                    placeholder="Detalla tu solicitud..."
                    className="w-full h-32 p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none text-xs font-medium dark:text-white resize-none focus:border-blue-600"
                    required
                  />
                </div>

                <button className="w-full bg-zinc-900 dark:bg-blue-600 text-white py-6 rounded-3xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-blue-600 dark:hover:bg-blue-500 transition-all active:scale-95">
                  Tramitar Solicitud
                </button>
              </form>
            </section>

            {/* HISTORIAL BREVE */}
            <div className="px-6">
               <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-300 mb-6">Últimos Trámites</h4>
               <div className="space-y-4">
                  {requests.slice(0, 3).map(req => (
                    <div key={req.id} className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border dark:border-zinc-800">
                       <span className="text-lg">{req.type === 'Vacaciones' ? '🏝️' : '⚠️'}</span>
                       <div className="flex-1">
                          <p className="text-[10px] font-black dark:text-white truncate w-32">{req.desc}</p>
                          <p className="text-[8px] text-zinc-400 uppercase">{req.date}</p>
                       </div>
                       <span className="text-[7px] font-black uppercase px-2 py-1 bg-white dark:bg-zinc-800 rounded-full border dark:border-zinc-700">Pendiente</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;