import axios from 'axios';
import { useUserStore } from '@/store/UserStore';
import { useRouter } from 'vue-router';

const router = useRouter();

// 建立 axios 實例
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 請求攔截器
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 響應攔截器
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 檢查是否有響應對象，且狀態碼是否為 401
    if (error.response && error.response.status === 401) {
      const userStore = useUserStore();
      userStore.clearUser();
      router.push('/login');
      console.warn('登錄過期或權限不足，已自動登出');
    }

    // 依然要把錯誤拋出，讓具體的 API 調用處可以捕捉到（例如顯示提示訊息）
    return Promise.reject(error);
  }
);

export default apiClient;
