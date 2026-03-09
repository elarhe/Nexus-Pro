import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion'; // Librería extra para transiciones
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// Importación de todas las páginas del ecosistema NEXUS Pro
import Login from './pages/Login';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import CustomerShop from './pages/CustomerShop';
import Dashboard from './pages/Dashboard';
import Community from './pages/Community';
import Offers from './pages/Offers';
import ProductDetail from './pages/ProductDetail';
import Locations from './pages/Locations';
import AboutUs from './pages/AboutUs';
import Training from './pages/Training';
import Favorites from './pages/Favorites';
import Orders from './pages/Orders';

function App() {
  const { user } = useAuth();
  const location = useLocation(); // Necesario para las animaciones de transición

  return (
    /* mode="wait" asegura que una página salga antes de que entre la siguiente */
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        {/* 1. RUTA PÚBLICA: Acceso inicial */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/shop" replace /> : <Login />} 
        />
        
        {/* 2. RUTAS COMUNES: Accesibles por cualquier rol logueado */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'worker', 'admin']} />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/community" element={<Community />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/locations" element={<Locations />} />
        </Route>

        {/* 3. RUTAS COMERCIALES: Solo Clientes (User) y Administradores */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'admin']} />}>
          <Route path="/shop" element={<CustomerShop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/favs" element={<Favorites />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        {/* 4. RUTAS OPERATIVAS: Solo Trabajadores (Worker) y Administradores */}
        <Route element={<ProtectedRoute allowedRoles={['worker', 'admin']} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/training" element={<Training />} />
        </Route>

        {/* 5. RUTA DE CONTROL: Exclusiva para el Administrador */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminPanel />} />
        </Route>

        {/* 6. REDIRECCIONES DE SEGURIDAD Y FALLBACK */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
        
      </Routes>
    </AnimatePresence>
  );
}

export default App;