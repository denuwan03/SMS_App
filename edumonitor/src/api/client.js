import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiClient = axios.create({
  baseURL: 'http://10.69.133.127:3000/api', // Use your actual IP
});

// Add a request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    const authData = await AsyncStorage.getItem('authData');
    if (authData) {
      const { token } = JSON.parse(authData);
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;