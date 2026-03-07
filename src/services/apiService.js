const BASE_URL = 'https://dummyjson.com';

export const apiService = {
  // POST: Login
  login: async (username, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) throw new Error('Usuario o contraseña incorrectos');
    return response.json();
  },

  // GET: Obtener productos (para el Dashboard)
  getProducts: async () => {
    const response = await fetch(`${BASE_URL}/products?limit=10`);
    return response.json();
  },

  // DELETE: Borrar producto (valorado positivamente)
  deleteProduct: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  addProduct: async (productData) => {
    const response = await fetch(`${BASE_URL}/products/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    return response.json();
  }
};