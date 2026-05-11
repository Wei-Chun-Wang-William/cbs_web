<template>
  <div class="register-container">
    <el-card class="register-card">
      <template #header>
        <div class="card-header">
          <span>創建帳號</span>
        </div>
      </template>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        @submit.prevent="createAccount"
        label-width="100px"
        class="register-form"
      >
        <el-form-item label="使用者名稱" prop="userName">
          <el-input v-model="form.userName" type="text" placeholder="請輸入使用者名稱" clearable />
        </el-form-item>

        <el-form-item label="電子郵件" prop="email">
          <el-input v-model="form.email" type="email" placeholder="請輸入電子郵件" clearable />
        </el-form-item>

        <el-form-item label="密碼" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="請輸入密碼"
            show-password
          />
        </el-form-item>

        <el-form-item label="確認密碼" prop="confirmPassword">
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="請再次輸入密碼"
            show-password
          />
        </el-form-item>

        <el-form-item label="電話號碼" prop="phone">
          <el-input v-model="form.phone" type="tel" placeholder="請輸入電話號碼" clearable />
        </el-form-item>

        <div class="form-actions">
          <el-button type="primary" @click="createAccount" :loading="isLoading">
            創建帳號
          </el-button>
          <RouterLink to="/login">
            <el-button type="default">返回登入</el-button>
          </RouterLink>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import { ElMessage } from 'element-plus';
  import type { FormInstance } from 'element-plus';
  import { useLoadingStore } from '@/store/LoadingStore';
  import apiClient from '@/config/http';
  import router from '@/router';
  import type { CreateAccountResponseDto } from '@/types/CreateAccountDto/CreateAccountResponseDto.ts';

  const loadingStore = useLoadingStore();
  const formRef = ref<FormInstance>();
  const isLoading = ref(false);

  const form = reactive({
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });

  const rules = {
    userName: [
      { required: true, message: '請輸入使用者名稱', trigger: 'blur' },
      { min: 3, max: 20, message: '使用者名稱長度應在 3-20 之間', trigger: 'blur' },
    ],
    email: [
      { required: true, message: '請輸入電子郵件', trigger: 'blur' },
      { type: 'email', message: '請輸入有效的電子郵件格式', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '請輸入密碼', trigger: 'blur' },
      { min: 6, message: '密碼長度至少 6 個字符', trigger: 'blur' },
    ],
    confirmPassword: [
      { required: true, message: '請確認密碼', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value === '') {
            callback(new Error('請確認密碼'));
          } else if (value !== form.password) {
            callback(new Error('兩次輸入密碼不一致!'));
          } else {
            callback();
          }
        },
        trigger: 'blur',
      },
    ],
    phone: [
      { required: true, message: '請輸入電話號碼', trigger: 'blur' },
      { min: 9, max: 10, message: '電話號碼長度應在 9-10 之間', trigger: 'blur' },
    ],
  };

  async function createAccount() {
    if (!formRef.value) return;

    await formRef.value.validate(async (valid) => {
      if (!valid) return;

      isLoading.value = true;
      loadingStore.startLoading();

      const payload = {
        userName: form.userName,
        email: form.email,
        password: form.password,
        phone: form.phone,
      };

      try {
        const response = await apiClient.post('/cbsController/createUser', payload);
        const data: CreateAccountResponseDto = response.data;

        if (data.success) {
          ElMessage.success('帳號創建成功！');
          form.userName = '';
          form.email = '';
          form.password = '';
          form.confirmPassword = '';
          form.phone = '';
          formRef.value?.resetFields();
          router.push('/login');
        } else {
          ElMessage.error(data.message || '帳號創建失敗，請稍後重試');
        }
      } catch (error) {
        ElMessage.error('帳號創建失敗，請檢查連線或稍後重試');
        console.error(error);
      } finally {
        isLoading.value = false;
        loadingStore.stopLoading();
      }
    });
  }
</script>

<style scoped>
  .register-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    background-color: white;
    padding: 20px;
  }

  .register-card {
    width: 100%;
    max-width: 500px;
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

  .register-form {
    padding: 20px 0;
  }

  .register-form :deep(.el-form-item) {
    margin-bottom: 24px;
  }

  .register-form :deep(.el-input__wrapper) {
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
  }
</style>
