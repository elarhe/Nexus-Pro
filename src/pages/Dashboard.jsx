import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/apiService';
import MainLayout from '../layouts/MainLayout';
import { motion } from 'framer-motion';

const Dashboard = () => {
  // Consumo de API con GET usando TanStack Query
  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: apiService.getProducts
  });

  if (isLoading) return <div className="flex justify-center mt-20 font-bold">Cargando inventario...</div>;

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de Inventario</h1>
        <p className="text-gray-500">Consulta los productos disponibles en el sistema.</p>
      </div>

      {/* Grid Responsive: cumple con los requisitos de tamaño */}
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {data?.products.map((product) => (
          <motion.div 
            layout
            key={product.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover rounded-lg mb-4" />
            <h3 className="font-bold text-gray-800 truncate">{product.title}</h3>
            <p className="text-blue-600 font-black mt-2">{product.price}€</p>
            <span className="text-[10px] bg-gray-100 px-2 py-1 rounded mt-2 inline-block uppercase text-gray-500">
              {product.category}
            </span>
          </motion.div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Dashboard;