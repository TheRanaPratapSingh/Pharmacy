import axios from 'axios';

// Visual Studio IIS Express (HTTPS). Change to http://localhost:5000/api if using dotnet run --launch-profile http
export const API_BASE_URL = 'https://localhost:44342/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getMedicines = () => api.get('/medicines');

export const searchMedicines = (name) =>
  api.get('/medicines/search', { params: { name } });

export const addMedicine = (medicine) => api.post('/medicines', medicine);

export const getSales = () => api.get('/sales');

export const createSale = (sale) => api.post('/sales', sale);

export default api;
