import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiService } from '../services/apiService';
import MainLayout from '../layouts/MainLayout';
import { useForm } from 'react-hook-form';

const AdminPanel = () => {
  const { register, handleSubmit, reset } = useForm();
  
  // Estado local para que la UI cambie aunque la API no guarde los datos
  const [products, setProducts] = useState([]);

  // GET: Traer productos inicialmente
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: apiService.getProducts,
  });

  // Cuando la API nos da los datos por primera vez, los guardamos en el estado local
  useEffect(() => {
    if (data?.products) {
      setProducts(data.products);
    }
  }, [data]);

  // POST: Crear producto
  const addMutation = useMutation({
    mutationFn: apiService.addProduct,
    onSuccess: (newProduct) => {
      // TRUCO: Añadimos el nuevo producto al principio de nuestra lista local
      // Le damos un ID aleatorio porque la API siempre devuelve ID 195
      const productWithFakeId = { ...newProduct, id: Math.random() * 1000 };
      setProducts([productWithFakeId, ...products]);
      
      alert(`¡Éxito! Producto "${newProduct.title}" creado visualmente.`);
      reset();
    }
  });

  // DELETE: Borrar producto
  const deleteMutation = useMutation({
    mutationFn: apiService.deleteProduct,
    onSuccess: (deletedData) => {
      // TRUCO: Filtramos la lista local para quitar el producto que acabamos de borrar
      // Usamos el ID que guardamos cuando el usuario hizo click
      setProducts(prev => prev.filter(p => p.id !== deletedData.id));
      alert("Producto eliminado de la vista local.");
    }
  });

  const onSubmit = (formData) => {
    addMutation.mutate({
      title: formData.title,
      price: parseFloat(formData.price),
    });
  };

  if (isLoading) return <div className="p-10 font-bold text-center">Cargando panel...</div>;

  return (
    <MainLayout>
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded">
        <h1 className="text-2xl font-bold text-red-700">MODO ADMINISTRADOR</h1>
        <p className="text-red-600 font-medium text-sm">Control total de inventario y métodos HTTP (GET, POST, DELETE)</p>
      </div>

      {/* FORMULARIO POST */}
      <section className="bg-white p-6 rounded-xl shadow-sm mb-8 border border-gray-100">
        <h2 className="text-lg font-bold mb-4 text-gray-700">Añadir Nuevo Recurso (POST)</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            {...register("title", { required: true })}
            placeholder="Nombre del producto"
            className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-200"
          />
          <input 
            {...register("price", { required: true })}
            type="number"
            placeholder="Precio"
            className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-200"
          />
          <button 
            type="submit"
            className="bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            {addMutation.isPending ? 'Enviando...' : 'CREAR PRODUCTO'}
          </button>
        </form>
      </section>

      {/* TABLA DE PRODUCTOS (GET + DELETE local) */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-bold text-gray-600 text-sm">Producto</th>
              <th className="p-4 font-bold text-gray-600 text-sm hidden md:table-cell">Precio</th>
              <th className="p-4 font-bold text-gray-600 text-sm">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4 font-medium text-gray-700 text-sm">{product.title}</td>
                <td className="p-4 hidden md:table-cell text-blue-600 font-semibold text-sm">{product.price}€</td>
                <td className="p-4">
                  <button 
                    onClick={() => {
                        if(confirm(`¿Eliminar ${product.title}?`)) {
                            // Pasamos el ID real para que la API lo reciba y el estado local lo filtre
                            deleteMutation.mutate(product.id);
                        }
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded text-[10px] font-bold hover:bg-red-600 uppercase"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
};

export default AdminPanel;