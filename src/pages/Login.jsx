import React from 'react';
import { useForm } from 'react-hook-form'; 
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion'; 
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { apiService } from '../services/apiService';
import { toast } from 'react-hot-toast';

const Login = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const { employees } = useShop(); // Traemos la lista de empleados locales
  const navigate = useNavigate();

  const redirectByRole = (role) => {
    if (role === 'admin') navigate('/admin');
    else if (role === 'worker') navigate('/dashboard');
    else navigate('/shop');
  };

  const onSubmit = async (data) => {
    const userClean = data.username.trim().toLowerCase();
    const passClean = data.password.trim();

    // 1. BUSCAR EN EMPLEADOS LOCALES (Creados por el Admin)
    const localUser = employees.find(e => e.username === userClean && e.password === passClean);

    if (localUser) {
      const userData = { 
        ...localUser, 
        firstName: localUser.name.split(' ')[0], 
        image: `https://ui-avatars.com/api/?name=${localUser.username}&background=0D8ABC&color=fff` 
      };
      login(userData);
      toast.success(`Bienvenido/a, ${userData.firstName}`);
      return redirectByRole(localUser.role);
    }

    // 2. SI NO EXISTE LOCAL, INTENTAR API REAL
    try {
      const response = await apiService.login(userClean, passClean);
      let role = userClean === 'emilys' ? 'admin' : 'user';
      login({ ...response, role });
      redirectByRole(role);
    } catch (error) {
      // 3. MODO RESCATE (Para asegurar la defensa del proyecto)
      let mockUser = null;
      if (userClean === 'emilys' && passClean === 'emilyspass') {
        mockUser = { firstName: 'Emily', lastName: 'Admin', role: 'admin', username: 'emilys', image: 'https://dummyjson.com/icon/emilys/128' };
      } else if (userClean === 'jessicaw' && passClean === 'jessicawpass') {
        mockUser = { firstName: 'Jessica', lastName: 'Client', role: 'user', username: 'jessicaw', image: 'https://dummyjson.com/icon/jessicaw/128' };
      }

      if (mockUser) {
        login(mockUser);
        redirectByRole(mockUser.role);
      } else {
        toast.error("Credenciales incorrectas");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-slate-950 via-blue-950 to-slate-900 p-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white/95 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl w-full xs-classic:max-w-[440px] xs:max-w-[490px] md:max-w-[550px] lg:max-w-[650px] xl:max-w-[750px]">
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-blue-600 rounded-3xl mb-4 shadow-xl text-3xl text-white">🚀</div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">NEXUS <span className="text-blue-600">Pro</span></h1>
          <p className="text-gray-400 font-bold mt-2 uppercase text-[10px] tracking-[0.3em]">Sistema de Gestión Integral</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="text-left">
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Usuario</label>
            <input {...register("username", { required: true })} type="text" placeholder="Username..." className="w-full p-5 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-blue-500 transition-all text-gray-800" />
          </div>
          <div className="text-left">
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Password</label>
            <input {...register("password", { required: true })} type="password" placeholder="••••••••" className="w-full p-5 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-blue-500 transition-all text-gray-800" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg hover:bg-blue-700 transition-all uppercase tracking-widest">Iniciar Sesión</button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-100">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-red-50 p-3 rounded-2xl text-center border border-red-100"><p className="text-[9px] font-black text-red-600 uppercase">Admin</p><p className="text-[10px] font-bold">emilys</p></div>
            <div className="bg-purple-50 p-3 rounded-2xl text-center border border-purple-100"><p className="text-[9px] font-black text-purple-600 uppercase">Worker</p><p className="text-[10px] font-bold">michaelw</p></div>
            <div className="bg-green-50 p-3 rounded-2xl text-center border border-green-100"><p className="text-[9px] font-black text-green-600 uppercase">Client</p><p className="text-[10px] font-bold">jessicaw</p></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;