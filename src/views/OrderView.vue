<template>
  <div class="order-wrapper">
    <el-card shadow="never">
      <template #header>
        <h2 class="page-title">訂單查詢</h2>
      </template>

      <el-table :data="orderList" style="width: 100%" stripe>
        <el-table-column prop="orderId" label="訂單編號" width="180" />
        <el-table-column prop="concertName" label="活動名稱" min-width="150" />
        <el-table-column prop="areaName" label="區域" width="120" />

        <el-table-column prop="unitPrice" label="單價" width="100">
          <template #default="scope"> ${{ scope.row.unitPrice }} </template>
        </el-table-column>

        <el-table-column label="狀態" width="120">
          <template #default="scope">
            <el-tag
              :type="
                orderStatusConfig[scope.row.orderStatusCode as keyof typeof OrderStatusConfig]?.type
              "
            >
              {{
                orderStatusConfig[scope.row.orderStatusCode as keyof typeof OrderStatusConfig]
                  ?.label
              }}
            </el-tag>

            <el-button
              v-if="scope.row.orderStatusCode === OrderStatus.PENDING_PAYMENT"
              type="primary"
              size="small"
              @click="payOrder(scope.row.orderId)"
            >
              立即付款
            </el-button>
          </template>
        </el-table-column>
        <el-table-column prop="paymentMethodName" label="付款方式" width="120" />

        <el-table-column label="時間資訊" width="220">
          <template #default="scope">
            <div class="time-info">
              <div>建立: {{ DateUtil.formatStandard(scope.row.crtDateTime) }}</div>
              <div v-if="scope.row.paymentDateTime">
                付款: {{ DateUtil.formatStandard(scope.row.paymentDateTime) }}
              </div>
              <div v-if="scope.row.expiredDateTime">
                過期: {{ DateUtil.formatStandard(scope.row.expiredDateTime) }}
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import apiClient from '@/config/http';
  import { useLoadingStore } from '@/store/LoadingStore';
  import { useUserStore } from '@/store/UserStore';
  import type GetOrderByUserRequestDto from '@/types/OrderDto/GetOrderByUserRequestDto';
  import type GetOrderByUserResponseDto from '@/types/OrderDto/GetOrderByUserResponseDto';
  import type OrderVo from '@/types/OrderDto/OrderVo';
  import { DateUtil } from '@/utils/DateUtil';
  import { ElMessage } from 'element-plus';
  import { onMounted, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { OrderStatus, OrderStatusConfig } from '@/enums/OrderStatus';
  import type PayOrderRequestDto from '@/types/OrderDto/PayOrderRequestDto';
  import type PayOrderResponseDto from '@/types/OrderDto/PayOrderResponseDto';

  const router = useRouter();
  const loadingStore = useLoadingStore();
  const userStore = useUserStore();
  const orderList = ref<OrderVo[]>([]);
  const orderStatusConfig = OrderStatusConfig;

  const init = async () => {
    try {
      loadingStore.startLoading();
      const payload: GetOrderByUserRequestDto = {
        userVo: userStore.getUser(),
      };
      const response = await apiClient.post('/cbsController/getOrderByUser', payload);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const getOrderByUserResponseDto: GetOrderByUserResponseDto = response.data;
      orderList.value = getOrderByUserResponseDto.orderVoList;
    } catch (error) {
      ElMessage.error('資料載入失敗');
      console.log('Error fetching orders:', error);
    } finally {
      loadingStore.stopLoading();
    }
  };

  onMounted(() => {
    if (!userStore.checkLogin()) {
      ElMessage.warning('請先登入');
      router.push('/login');
    } else {
      init();
    }
  });

  const payOrder = async (orderId: string) => {
    const payload: PayOrderRequestDto = {
      orderId: orderId,
    };
    const response = await apiClient.post('/cbsController/payOrder', payload);
    const payOrderResponseDto: PayOrderResponseDto = response.data;

    if (payOrderResponseDto.paySuccess) {
      ElMessage.success('付款成功');
    } else {
      ElMessage.error('付款失敗');
    }

    router.go(0);
  };
</script>

<style scoped>
  /* 這是達成你要求的「左右留白」核心代碼 */
  .order-wrapper {
    max-width: 1400px; /* 控制最大寬度 */
    margin: 40px auto; /* 上下留 40px，左右自動置中 */
    padding: 0 20px; /* 在手機版時，左右仍有最小間距 */
  }

  .page-title {
    margin: 0;
    font-size: 18px;
    color: #303133;
  }

  .time-info {
    font-size: 12px;
    line-height: 1.5;
    color: #606266;
  }

  .el-button {
    margin-top: 8px;
  }
</style>
