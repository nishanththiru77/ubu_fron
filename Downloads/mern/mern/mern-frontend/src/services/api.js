import axios from 'axios';
import LOCAL_PRODUCTS from '../productsData';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const productAPI = {
    // GET
    getAllProducts: async () => {
        try {
            const response = await api.get('/getproduct');
            return response.data; 
        } catch (error) {
            // If backend is unreachable (network error), fall back to local sample data
            console.warn("Error fetching all products, falling back to local data:", error?.message || error);
            // Return local products so the frontend can function without the backend
            if (!error?.response) {
                // read any locally created products (fallback creations)
                let localCreated = [];
                try { localCreated = JSON.parse(localStorage.getItem('localProducts') || '[]'); } catch (e) { localCreated = []; }

                const mappedLocal = LOCAL_PRODUCTS.map(p => ({
                    _id: p.id?.toString() || Math.random().toString(36).slice(2),
                    name: p.name,
                    price: p.price,
                    description: p.description || '',
                    category: p.category || 'General',
                    stock: p.stock ?? 10,
                    image: p.image || null,
                }));

                // localCreated are assumed to already be in backend-like shape
                return [...mappedLocal, ...localCreated];
            }
            throw error;
        }
    },

    // POST
    createProduct: async (productData) => {
        try {
            const response = await api.post('/postProduct', productData);
            return response.data;
        } catch (error) {
            // If backend is unreachable, fall back by saving locally and returning the created object
            console.warn("Create product failed, falling back to local result:", error?.message || error);
            if (!error?.response) {
                const fallback = {
                    _id: Math.random().toString(36).slice(2),
                    name: productData.name,
                    price: productData.price,
                    description: productData.description || '',
                    category: productData.category || 'General',
                    stock: productData.stock ?? 0,
                    image: productData.image || null,
                };

                try {
                    const raw = localStorage.getItem('localProducts') || '[]';
                    const arr = JSON.parse(raw);
                    arr.push(fallback);
                    localStorage.setItem('localProducts', JSON.stringify(arr));
                } catch (e) {
                    console.error('Failed saving local product fallback', e);
                }

                return fallback;
            }
            console.error("Error creating product:", error);
            throw error.response?.data?.error || new Error("Failed to create product");
        }
    },

    // PUT
    updateProduct: async (id, productData) => {
        try {
            const response = await api.put(`/updateProduct/${id}`, productData);
            return response.data;
        } catch (error) {
            console.warn(`Update product failed for ID ${id}, attempting local update:`, error?.message || error);
            if (!error?.response) {
                try {
                    const raw = localStorage.getItem('localProducts') || '[]';
                    const arr = JSON.parse(raw);
                    const idx = arr.findIndex(p => p._id === id || p.id === id);
                    if (idx !== -1) {
                        arr[idx] = { ...arr[idx], ...productData };
                        localStorage.setItem('localProducts', JSON.stringify(arr));
                        return arr[idx];
                    }
                } catch (e) { console.error('Local update failed', e); }
            }
            console.error(`Error updating product ID ${id}:`, error);
            throw error.response?.data?.error || new Error("Failed to update product");
        }
    },

    // DELETE
    deleteProduct: async (id) => {
        try {
            const response = await api.delete(`/deleteProduct/${id}`);
            return response.data;
        } catch (error) {
            console.warn(`Delete product failed for ID ${id}, attempting local delete:`, error?.message || error);
            if (!error?.response) {
                try {
                    const raw = localStorage.getItem('localProducts') || '[]';
                    const arr = JSON.parse(raw);
                    const updated = arr.filter(p => (p._id || p.id) !== id);
                    localStorage.setItem('localProducts', JSON.stringify(updated));
                    return { success: true };
                } catch (e) { console.error('Local delete failed', e); }
            }
            console.error(`Error deleting product ID ${id}:`, error);
            throw error.response?.data?.error || new Error("Failed to delete product");
        }
    },
};

export default api;