const BASE_URL = 'https://dummyjson.com';

export const apiService = {

  login: async (username, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) throw new Error('Credenciales incorrectas');
    return response.json();
  },

  // Obtener todos los productos (Tienda)
  getProducts: async () => {
    const response = await fetch(`${BASE_URL}/products`);
    return response.json();
  },

  // BUSCAR productos (Requisito: cliente busca en la tienda)
  searchProducts: async (query) => {
    const response = await fetch(`${BASE_URL}/products/search?q=${query}`);
    return response.json();
  },

  // Obtener datos completos del usuario (para el Perfil)
  getUserProfile: async (id) => {
    const response = await fetch(`${BASE_URL}/users/${id}`);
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
  },

  getCategories: async () => {
    const res = await fetch(`${BASE_URL}/products/categories`);
    return res.json();
  },
  getProductsByCategory: async (category) => {
    const res = await fetch(`${BASE_URL}/products/category/${category}`);
    return res.json();
  },
  getPosts: async () => {
    const res = await fetch(`${BASE_URL}/posts?limit=10`);
    return res.json();
  },
  createPost: async (postData) => {
    const res = await fetch(`${BASE_URL}/posts/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData)
    });
    return res.json();
  },
  getProductById: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');
    return response.json();
  },
};