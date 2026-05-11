<script setup lang="ts">
  import { useRouter, useRoute } from 'vue-router';
  import { ref } from 'vue';
  import { Menu, SwitchButton, Microphone } from '@element-plus/icons-vue';
  import { useUserStore } from '@/store/UserStore';
  import apiClient from '@/config/http';
  import { ElMessage } from 'element-plus';
  import { useLoadingStore } from '@/store/LoadingStore';

  const router = useRouter();
  const route = useRoute();
  const userStore = useUserStore();
  const loadingStore = useLoadingStore();

  const isDrawerOpen = ref(false);

  const handleMobileNavClick = (key: string) => {
    router.push(key);
    isDrawerOpen.value = false;
  };

  const handleLogin = () => {
    isDrawerOpen.value = false;
    router.push('/login');
  };

  const handleLogout = async () => {
    loadingStore.startLoading();
    isDrawerOpen.value = false;
    await apiClient.post('/cbsController/logout');
    await new Promise((resolve) => setTimeout(resolve, 500));
    loadingStore.stopLoading();
    userStore.clearUser();
    window.location.href = '/';
  };
</script>

<template>
  <el-header class="navbar-header">
    <el-row justify="space-between" align="middle" class="navbar-row">
      <el-col :span="18" class="flex-center">
        <div class="logo" @click="router.push('/')">
          <el-icon :size="24" color="var(--el-color-primary)"><Microphone /></el-icon>
          <span class="logo-text">Concert Hub</span>
        </div>

        <el-menu
          :default-active="route.path"
          mode="horizontal"
          :ellipsis="false"
          class="hidden-sm-and-down desktop-menu"
          @select="(key) => router.push(key)"
        >
          <el-menu-item index="/">首頁</el-menu-item>
          <el-menu-item index="/about">關於我們</el-menu-item>
          <el-menu-item index="/orderView">訂單查詢</el-menu-item>
        </el-menu>
      </el-col>

      <el-col :span="6" class="flex-end">
        <div class="hidden-sm-and-down">
          <el-space v-if="userStore.loginUser.isLogin" size="large">
            <el-text size="default" type="info">
              歡迎，<el-text strong type="primary">{{ userStore.loginUser.userName }}</el-text>
            </el-text>
            <el-button type="danger" link @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>登出
            </el-button>
          </el-space>
          <el-button v-else type="primary" round @click="handleLogin">登入</el-button>
        </div>

        <el-button link class="hidden-sm-and-up" @click="isDrawerOpen = true">
          <el-icon :size="24"><Menu /></el-icon>
        </el-button>
      </el-col>
    </el-row>
  </el-header>

  <el-drawer v-model="isDrawerOpen" title="導航菜單" direction="rtl" size="280px">
    <el-menu :default-active="route.path" mode="vertical" @select="handleMobileNavClick">
      <el-menu-item index="/">首頁</el-menu-item>
      <el-menu-item index="/about">關於我們</el-menu-item>
      <el-menu-item index="/orderView">訂單查詢</el-menu-item>
    </el-menu>
    <div style="padding: 20px">
      <el-button
        v-if="!userStore.loginUser.isLogin"
        type="primary"
        @click="handleLogin"
        style="width: 100%"
        >登入</el-button
      >
      <el-button v-else type="danger" plain @click="handleLogout" style="width: 100%"
        >登出</el-button
      >
    </div>
  </el-drawer>
</template>

<style scoped>
  .navbar-header {
    --el-header-padding: 0 20px;
    --el-header-height: 64px;
    background-color: var(--el-bg-color);
    border-bottom: 1px solid var(--el-border-color-light);
    box-shadow: var(--el-box-shadow-lighter);
  }

  .navbar-row {
    height: 100%;
    max-width: 1300px;
    margin: 0 auto;
  }

  .flex-center {
    display: flex;
    align-items: center;
    height: 100%;
  }

  .flex-end {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    margin-right: 40px; /* 控制 Logo 與選單之間的距離 */
  }

  .logo-text {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  /* 桌面選單客製化：移除底線並確保高度填滿 */
  .desktop-menu {
    border-bottom: none !important;
    height: 100%;
    background: transparent;
  }

  /* 隱藏邏輯 (若未全域引入 display.css) */
  @media (max-width: 768px) {
    .hidden-sm-and-down {
      display: none !important;
    }
  }
  @media (min-width: 769px) {
    .hidden-sm-and-up {
      display: none !important;
    }
  }
</style>
