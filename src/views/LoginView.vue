<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <span>登入</span>
        </div>
      </template>

      <el-form :model="form" @submit.prevent="login" label-width="80px" class="login-form">
        <el-form-item label="電子郵件">
          <el-input v-model="form.email" type="email" placeholder="請輸入電子郵件" clearable />
        </el-form-item>

        <el-form-item label="密碼">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="請輸入密碼"
            show-password
          />
        </el-form-item>

        <div class="form-actions">
          <el-button type="primary" @click="login" :loading="isLoading"> 登入 </el-button>
          <RouterLink to="/createAccount">
            <el-button type="default">創建帳號</el-button>
          </RouterLink>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import { ElMessage } from 'element-plus';
  import { useLoadingStore } from '@/store/LoadingStore';
  import { useUserStore } from '@/store/UserStore';
  import apiClient from '@/config/http';
  import type { LoginResponseDto } from '@/types/LoginDto/LoginResponseDto.ts';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const loadingStore = useLoadingStore();
  const userStore = useUserStore();

  const isLoading = ref(false);

  const form = reactive({
    email: '',
    password: '',
  });

  const user = reactive({
    userId: '',
    userName: '',
    email: '',
  });

  async function login() {
    if (!form.email || !form.password) {
      ElMessage.warning('請填寫所有必填項');
      return;
    }

    isLoading.value = true;
    loadingStore.startLoading();

    const payload = {
      userInfo: {
        email: form.email,
        password: form.password,
      },
    };

    try {
      const response = await apiClient.post('/cbsController/login', payload);
      const responsePayload: LoginResponseDto = response.data;

      if (responsePayload.isLoginSuccess) {
        user.userId = responsePayload.userInfo.userId;
        user.userName = responsePayload.userInfo.userName;
        user.email = responsePayload.userInfo.email;

        userStore.setUser(user.userId, user.userName, user.email, responsePayload.isLoginSuccess);

        ElMessage.success('登入成功！');
        router.push('/');
      } else {
        ElMessage.error('登入失敗！');
      }
    } catch (error) {
      ElMessage.error('登入失敗，請檢查連線或稍後重試');
      console.error(error);
    } finally {
      isLoading.value = false;
      loadingStore.stopLoading();
    }
  }
</script>

<style scoped>
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    background-color: white;
    padding: 20px;
  }

  .login-card {
    width: 100%;
    max-width: 450px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 600;
    color: #333;
  }

  .login-form {
    padding: 20px 0;
  }

  .login-form :deep(.el-form-item) {
    margin-bottom: 24px;
  }

  .login-form :deep(.el-input__wrapper) {
    border-radius: 4px;
  }

  .form-actions {
    display: flex;
    gap: 12px;
    margin-top: 32px;
    justify-content: center;
  }

  .form-actions .el-button {
    flex: 1;
    min-height: 40px;
    font-size: 14px;
    font-weight: 500;
  }

  .form-actions a {
    flex: 1;
    text-decoration: none;
  }

  .form-actions a .el-button {
    width: 100%;
  }

  @media (max-width: 600px) {
    .login-card {
      max-width: 100%;
    }

    .form-actions {
      flex-direction: column;
    }

    .form-actions .el-button {
      width: 100%;
    }
  }
</style>
