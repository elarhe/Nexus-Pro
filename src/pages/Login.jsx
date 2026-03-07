import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // Llamada real a la API (POST)
      const response = await apiService.login(data.username, data.password);
      
      // Simulamos el rol: en DummyJSON 'emilys' será nuestra Admin
      const userData = {
        ...response,
        role: data.username === 'emilys' ? 'admin' : 'user'
      };
      
      login(userData);
      
      // Redirigir según el rol
      if (userData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      alert("Error de acceso: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-900 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full 
                   xs-classic:max-w-[420px] 
                   xs:max-w-[480px] 
                   md:max-w-[550px] 
                   lg:max-w-[600px] 
                   xl:max-w-[650px]"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">TASKFLOW <span className="text-blue-600">PRO</span></h1>
          <p className="text-gray-500 mt-2">Gestión de Inventario Corporativo</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Usuario</label>
            <input
              {...register("username", { required: "El usuario es necesario" })}
              className={`w-full p-4 border rounded-xl outline-none transition-all focus:ring-2 
                ${errors.username ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-200'}`}
              placeholder="Ej: emilys (admin) o michaelw (user)"
            />
            {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Contraseña</label>
            <input
              type="password"
              {...register("password", { required: "La contraseña es necesaria" })}
              className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="Introduce tu password"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-colors"
          >
            Iniciar Sesión
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Credenciales de prueba</p>
          <div className="flex justify-around mt-2 text-sm text-gray-600">
            <div><span className="font-bold">Admin:</span> emilys / emilyspass</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;