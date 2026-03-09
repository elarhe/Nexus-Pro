import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import MainLayout from '../layouts/MainLayout';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { t } = useLang();
  
  // Inicializamos el formulario con los datos actuales del usuario
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      image: user?.image || ''
    }
  });

  const onSubmit = (data) => {
    // El rol NO se envía aquí para que no se pueda modificar
    updateUser(data);
    toast.success(t?.lang === 'es' ? "Perfil actualizado correctamente" : "Profile updated successfully", {
      style: { borderRadius: '20px', background: '#333', color: '#fff' }
    });
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto pt-10 pb-24 px-4">
        
        <header className="mb-12">
          <h1 className="text-6xl font-black tracking-tighter dark:text-white text-zinc-900 uppercase italic">
            {t?.profile || "Perfil"}.
          </h1>
          <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-4">Personal Settings & Identity</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* COLUMNA IZQUIERDA: AVATAR */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[4rem] border dark:border-zinc-800 shadow-xl flex flex-col items-center text-center">
              <motion.img 
                key={user?.image}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={user?.image || `https://ui-avatars.com/api/?name=${user?.username}&background=random`} 
                className="w-32 h-32 rounded-[2.5rem] object-cover mb-6 border-4 border-blue-500 shadow-2xl bg-zinc-100 dark:bg-zinc-800"
                alt="Avatar"
              />
              <div className="px-4 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-[9px] font-black uppercase text-zinc-500 mb-2">
                ID: {user?.username}
              </div>
              <h2 className="text-xl font-black dark:text-white text-zinc-900 uppercase tracking-tighter">
                {user?.firstName}
              </h2>
              {/* ROL BLOQUEADO (Seguridad) */}
              <p className="text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-widest mt-2 border border-blue-100 dark:border-blue-900/50 px-3 py-1 rounded-lg">
                Role: {user?.role}
              </p>
            </div>

            <div className="bg-blue-600 p-8 rounded-[3rem] text-white shadow-lg">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Seguridad</p>
              <p className="text-xs font-medium leading-relaxed">Tu rol es gestionado por el departamento de IT. No puede ser modificado por el usuario.</p>
            </div>
          </div>

          {/* COLUMNA DERECHA: FORMULARIO EDITABLE */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-900 p-10 rounded-[4rem] border dark:border-zinc-800 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Nombre */}
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">Nombre</label>
                  <input 
                    {...register("firstName", { required: true })}
                    className="w-full p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                {/* Apellidos */}
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">Apellidos</label>
                  <input 
                    {...register("lastName", { required: true })}
                    className="w-full p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">Email Corporativo</label>
                  <input 
                    {...register("email", { required: true })}
                    type="email"
                    className="w-full p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                {/* URL Imagen */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">URL Imagen de Perfil</label>
                  <input 
                    {...register("image")}
                    placeholder="https://ejemplo.com/mifoto.jpg"
                    className="w-full p-5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] outline-none dark:text-white font-medium text-xs focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="mt-12 flex flex-col md:flex-row gap-4">
                <button 
                  type="submit"
                  className="flex-1 bg-zinc-900 dark:bg-blue-600 text-white py-6 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                >
                  {t?.lang === 'es' ? 'Guardar Cambios' : 'Save Changes'}
                </button>
              </div>
            </div>
            
            <p className="text-center mt-8 text-[9px] font-black text-zinc-400 uppercase tracking-widest opacity-50">
              NEXUS Pro Security Protocol Enabled
            </p>
          </div>

        </form>
      </div>
    </MainLayout>
  );
};

export default Profile;