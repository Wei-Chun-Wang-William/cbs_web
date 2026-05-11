import { defineStore } from 'pinia';
import { reactive } from 'vue';

export const useUserStore = defineStore('user', () => {
  const loginUser = reactive({
    isLogin: false,
    userId: '',
    userName: '',
    email: '',
    phone: '',
  });

  function getUser() {
    return loginUser;
  }

  function setUser(userId: string, userName: string, email: string, isLogin: boolean) {
    loginUser.userId = userId;
    loginUser.userName = userName;
    loginUser.email = email;
    loginUser.isLogin = isLogin;
  }

  function clearUser() {
    loginUser.isLogin = false;
    loginUser.userId = '';
    loginUser.userName = '';
    loginUser.email = '';
  }

  function checkLogin() {
    return loginUser.isLogin && loginUser.email !== '';
  }

  return { loginUser, getUser, setUser, clearUser, checkLogin };
});
