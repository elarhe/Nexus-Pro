import { motion } from 'framer-motion';

const UserSchedule = () => {
  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const shifts = [
    { day: 'Lunes', NEXUS: 'Inventario General', time: '09:00 - 14:00', color: 'bg-blue-100 text-blue-700' },
    { day: 'Martes', NEXUS: 'Reunión Equipo', time: '10:00 - 11:30', color: 'bg-purple-100 text-purple-700' },
    { day: 'Miércoles', NEXUS: 'Control de Stock', time: '09:00 - 14:00', color: 'bg-green-100 text-green-700' },
    { day: 'Jueves', NEXUS: 'Logística M4', time: '12:00 - 15:00', color: 'bg-orange-100 text-orange-700' },
    { day: 'Viernes', NEXUS: 'Cierre Semanal', time: '08:00 - 13:00', color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-8">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        📅 Mi Horario Semanal
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {shifts.map((shift, index) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={index} 
            className={`p-4 rounded-xl ${shift.color} border border-white shadow-sm`}
          >
            <p className="font-black uppercase text-[10px] tracking-widest opacity-70">{shift.day}</p>
            <p className="font-bold mt-1 text-sm">{shift.NEXUS}</p>
            <p className="text-xs mt-2 font-medium opacity-80">⏰ {shift.time}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UserSchedule;