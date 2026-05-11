<template>
  <div v-if="orderResponse?.orderId" class="purchaseTicket3">
    <el-result
      icon="success"
      title="訂單下單成功"
      :sub-title="'訂單編號：' + orderResponse?.orderId"
    >
      <template #extra>
        <el-alert
          type="warning"
          :closable="false"
          show-icon
          style="max-width: 500px; margin: 0 auto 20px"
        >
          <template #title>
            <span
              >請於
              <strong>{{ DateUtil.formatStandard(orderResponse?.expiredDatetime) }}</strong>
              前完成付款，否則訂單將自動取消。</span
            >
          </template>
        </el-alert>

        <div class="flex justify-center gap-4">
          <el-button type="primary" @click="router.push('/orderView')">查看訂單詳情</el-button>
          <el-button @click="router.push('/')">回到首頁</el-button>
        </div>
      </template>
    </el-result>
  </div>

  <div v-else class="loading-container">
    <div class="loading-content">
      <el-icon class="is-loading" :size="60" color="#409EFF">
        <Loading />
      </el-icon>

      <h2 class="title">訂單處理中...</h2>

      <el-alert
        title="請勿關閉或重新整理此畫面，以免影響您的購票權益。"
        type="warning"
        :closable="false"
        show-icon
        center
      />
      <p class="sub-text">正在為您保留座位，請稍候片刻</p>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { useCartStore } from '@/store/CartStore';
  import { onMounted, ref } from 'vue';
  import { ElMessage } from 'element-plus';
  import { Loading } from '@element-plus/icons-vue';
  import type { InitOrderRequestDto } from '@/types/OrderDto/InitOrderRequestDto';
  import { useUserStore } from '@/store/UserStore';
  import apiClient from '@/config/http';
  import type InitOrderResponseDto from '@/types/OrderDto/InitOrderResponseDto';
  import { DateUtil } from '@/utils/DateUtil';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const cartStore = useCartStore();
  const userStore = useUserStore();

  onMounted(() => {
    init();
  });

  const orderResponse = ref<InitOrderResponseDto | null>(null);

  const init = async () => {
    const payload: InitOrderRequestDto = {
      userId: userStore.getUser().userId,
      concertTicketPriceId: cartStore.getCartVo().concertTicketPriceId,
      price: cartStore.getCartVo().price,
      handlingFee: cartStore.getCartVo().handlingFee,
      totalPrice: cartStore.getCartVo().total_price,
      paymentMethodId: cartStore.getCartVo().paymentMethodId,
      paymentMethodCode: cartStore.getCartVo().paymentMethodCode,
    };

    try {
      const response = await apiClient.post('/cbsController/initOrder', payload);
      orderResponse.value = response.data;
      cartStore.clearCartVo(); // 清空購物車
      console.log('initOrderResponse', orderResponse.value);
    } catch (error) {
      console.error('initOrder失敗', error);
      ElMessage.error('訂單處理失敗，請稍後再試');
      router.push('/');
    }
  };
</script>

<style scoped>
  .loading-container {
    /* 撐滿整個視窗，確保沒有透明感 */
    width: 100vw;
    height: 100vh;
    /* background-color: #ffffff; 純白背景 */
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .loading-content {
    text-align: center;
    max-width: 400px;
    padding: 20px;
  }

  .is-loading {
    margin-bottom: 25px;
  }

  .title {
    font-size: 1.5rem;
    color: #303133;
    margin-bottom: 20px;
    font-weight: bold;
  }

  .sub-text {
    margin-top: 15px;
    color: #909399;
    font-size: 0.9rem;
  }

  /* 讓轉轉轉動起來（如果 icon 沒有自動轉的話） */
  .is-loading {
    animation: rotating 2s linear infinite;
  }

  @keyframes rotating {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .el-alert {
    margin: 20px 0 0;
  }

  .purchaseTicket3 {
    height: 80vh;
    margin: 70px auto;
    padding: 40px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .flex {
    display: flex;
  }
  .justify-center {
    justify-content: center;
  }
  .gap-4 {
    gap: 16px;
  }
</style>
