import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar Responsive */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
        <h2 className="text-xl font-black text-blue-600">TASKFLOW PRO</h2>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden xs:block">
            <p className="text-sm font-bold text-gray-800">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-blue-500 uppercase font-semibold">{user?.role}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-200 transition-colors"
          >
            Salir
          </button>
        </div>
      </nav>

      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;