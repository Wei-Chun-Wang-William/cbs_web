import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import apiClient from '@/config/http';
import type UserVo from '@/types/UserVo/UserVo';
import { useUserStore } from '@/store/UserStore';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/orderView',
      name: 'orderView',
      component: () => import('../views/OrderView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/createAccount',
      name: 'createAccount',
      component: () => import('../views/CreateAccount.vue'),
    },
    {
      path: '/concert/purchaseTicket',
      name: 'purchaseTicket',
      component: () => import('../views/PurchaseTicket1.vue'),
    },
    {
      path: '/concert/purchaseTicket2',
      name: 'purchaseTicket2',
      component: () => import('../views/PurchaseTicket2.vue'),
    },
    {
      path: '/concert/purchaseTicket3',
      name: 'purchaseTicket3',
      component: () => import('../views/PurchaseTicket3.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // 如果有緩存的位置（例如點擊瀏覽器「後退」按鈕），則回到該位置
    if (savedPosition) {
      return savedPosition;
    } else {
      // 否則，換頁時一律回到頂部
      return { top: 0, behavior: 'smooth' }; // behavior: 'smooth' 會有一點平滑滾動感
    }
  },
});

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();

  // 如果 Pinia 裡沒有資料，代表可能是剛重新整理或是第一次進來
  if (!userStore.getUser().email || !(userStore.getUser().email === '')) {
    try {
      const response = await apiClient.post('/cbsController/getCurrentUser');
      const userVo: UserVo = response.data;
      if (!userVo || !userVo.email) {
        throw new Error('No user data');
      }
      userStore.setUser(userVo.userId, userVo.userName, userVo.email, true); // 存入 Pinia
      next();
    } catch (error) {
      // 如果後端回傳 401，代表沒登入或 Token 過期
      console.log('User not authenticated, redirecting to login' + error);
      if (to.meta.requiresAuth) {
        next('/login'); // 如果要去的是保護頁面，強制踢回登入
      } else {
        next(); // 如果是去首頁等公開頁面，就繼續
      }
    }
  } else {
    next();
  }
});

export default router;
