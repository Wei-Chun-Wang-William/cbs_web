<template>
  <div class="purchaseTicket2">
    <el-row justify="center">
      <el-col :xs="24" :sm="18" :md="12" :lg="8">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <el-text size="large" box-bold>確認購票資訊</el-text>
            </div>
          </template>

          <el-descriptions :column="1" border title="演唱會明細">
            <el-descriptions-item label="演唱會名稱">{{
              cartStore.getCartVo().concertName
            }}</el-descriptions-item>
            <el-descriptions-item label="演出者">{{
              cartStore.getCartVo().performerName
            }}</el-descriptions-item>
            <el-descriptions-item label="舉辦地點">
              {{ cartStore.getCartVo().cityName }} - {{ cartStore.getCartVo().venueName }}
            </el-descriptions-item>
            <el-descriptions-item label="票區/座次">{{
              cartStore.getCartVo().areaName
            }}</el-descriptions-item>
          </el-descriptions>

          <el-space
            direction="vertical"
            alignment="stretch"
            fill
            :size="20"
            style="width: 100%; margin-top: 20px"
          >
            <el-text size="large" box-bold>付款方式</el-text>
            <el-radio-group v-model="selectedPaymentCode" style="width: 100%">
              <el-row :gutter="12">
                <el-col
                  v-for="paymentMethod in userPaymentMethodStore.getPaymentMethodList()"
                  :key="paymentMethod.paymentMethodCode"
                  :span="12"
                  style="margin-bottom: 12px"
                >
                  <el-radio
                    :value="paymentMethod.paymentMethodCode"
                    size="large"
                    border
                    style="width: 100%; margin-right: 0; display: flex"
                  >
                    {{ paymentMethod.paymentMethodName }}
                  </el-radio>
                </el-col>
              </el-row>
            </el-radio-group>

            <el-row>
              <el-col :span="12"><el-text type="info">票價總計</el-text></el-col>
              <el-col :span="12" style="text-align: right"
                >{{ cartStore.getCartVo().price }} 元</el-col
              >
            </el-row>
            <el-row>
              <el-col :span="12"><el-text type="info">手續費</el-text></el-col>
              <el-col :span="12" style="text-align: right"
                >{{ cartStore.getCartVo().handlingFee }} 元</el-col
              >
            </el-row>

            <el-divider style="margin: 0" />

            <el-row align="middle">
              <el-col :span="12"><el-text size="large" strong>總金額</el-text></el-col>
              <el-col :span="12" style="text-align: right">
                <el-statistic
                  :value="cartStore.getCartVo().total_price"
                  prefix="NT$"
                  value-style="color: var(--el-color-primary); font-weight: bold;"
                />
              </el-col>
            </el-row>
          </el-space>

          <template #footer>
            <div style="display: flex; gap: 10px">
              <el-button @click="router.back()" style="flex: 1">上一步</el-button>
              <el-button type="primary" @click="confirmBooking" style="flex: 1">確認訂單</el-button>
            </div>
          </template>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
  /* 僅保留最基本的容器邊距，不涉及組件內部細節 */
  .purchaseTicket2 {
    padding: 40px 15px;
    height: 80vh;
    margin: 70px auto;
  }
  .card-header {
    font-weight: bold;
  }
</style>

<script setup lang="ts">
  import { useCartStore } from '@/store/CartStore';

  import { ElMessage } from 'element-plus';
  import { computed, onMounted, ref } from 'vue';
  import { usePaymentMethodStore } from '@/store/PaymentMethodStore';
  import type PaymentMethodVo from '@/types/PaymentMethodVo/PaymentMethodVo';
  import { PaymentMethod } from '@/enums/PaymentMethod';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const cartStore = useCartStore();
  const userPaymentMethodStore = usePaymentMethodStore();
  const selectedPaymentCode = ref<string>(PaymentMethod.CREDIT_CARD); // 預設選擇信用卡付款

  const selectedPaymentMethod = computed<PaymentMethodVo | undefined>(() => {
    return userPaymentMethodStore
      .getPaymentMethodList()
      .find((item) => item.paymentMethodCode === selectedPaymentCode.value);
  });

  const confirmBooking = () => {
    if (!selectedPaymentCode.value) {
      ElMessage.warning('請選擇付款方式');
      return;
    }
    // 設定購物車裡的付款方式資訊，並導向結帳頁面
    cartStore.paymentMethodToCartVo(selectedPaymentMethod.value!);

    router.push('/concert/purchaseTicket3');
  };

  onMounted(() => {
    const concertIdFromCart = cartStore.getCartVo().concertId;
    if (!concertIdFromCart) {
      ElMessage.error('未找到演唱會資訊，請重新選擇演唱會');
      router.back();
    }
  });
</script>
