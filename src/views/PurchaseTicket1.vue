<template>
  <div class="purchaseTicket1">
    <el-card shadow="never" header="演唱會區域票價選擇">
      <el-table :data="concertTicketVOList" stripe style="width: 100%">
        <el-table-column prop="areaName" label="區域" width="180">
          <template #default="scope">
            <span class="text-lg">{{ scope.row.areaName }}</span>
          </template>
        </el-table-column>

        <el-table-column label="票價">
          <template #default="scope">
            <el-text class="mx-1" type="danger">TWD {{ scope.row.price.toLocaleString() }}</el-text>
          </template>
        </el-table-column>

        <el-table-column label="剩餘張數">
          <template #default="scope">
            <el-text class="mx-1" type="success">
              {{
                scope.row.availableQuantity > 0 ? `${scope.row.availableQuantity} 張` : '已售罄'
              }}</el-text
            >
          </template>
        </el-table-column>

        <el-table-column fixed="right" width="120">
          <template #default="scope">
            <el-button
              type="primary"
              :disabled="scope.row.availableQuantity === 0"
              @click="selectTicket(scope.row)"
            >
              {{ scope.row.availableQuantity > 0 ? '立即購票' : '售罄' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- <el-dialog v-model="dialogVisible" title="確認選擇" width="30%">
      <span
        >您選擇了：<strong>{{ selectedRow?.areaName }}</strong></span
      >
      <p>單價：TWD {{ selectedRow?.price.toLocaleString() }}</p>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBooking">進入下一步</el-button>
      </template>
    </el-dialog> -->
  </div>
</template>

<script lang="ts" setup>
  import apiClient from '@/config/http';
  import type GetConcertTicketPriceRequestDto from '@/types/ConcertTicketDto/GetConcertTicketPriceRequestDto';
  import type GetConcertTicketPriceResponseDto from '@/types/ConcertTicketDto/GetConcertTicketPriceResponseDto';
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { ElMessage } from 'element-plus';
  import { useCartStore } from '@/store/CartStore';
  import type ConcertTicketVo from '@/types/ConcertTicketDto/ConcertTicketVo';
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const concertTicketVOList = ref<GetConcertTicketPriceResponseDto['concertTicketPriceVoList']>([]);

  const cartStore = useCartStore();

  // 將 API 呼叫包裝在函式中
  const fetchTicketData = async () => {
    try {
      // 從路由參數中取得 concertId
      const concertIdFromUrl = cartStore.getCartVo().concertId;

      const payload: GetConcertTicketPriceRequestDto = {
        concertId: concertIdFromUrl,
      };

      const response = await apiClient.post('/cbsController/getConcertTicketPrice', payload);
      const getConcertTicketPriceResponseDto: GetConcertTicketPriceResponseDto = response.data;
      concertTicketVOList.value = getConcertTicketPriceResponseDto.concertTicketPriceVoList;

      console.log('取得票價成功:', concertTicketVOList.value);
    } catch (error) {
      console.error('取得票價失敗:', error);
    }
  };

  // const dialogVisible = ref(false);

  // 根據庫存數量決定標籤顏色
  // const getStockStatus = (qty: number) => {
  //   if (qty === 0) return 'info';
  //   if (qty < 100) return 'danger'; // 庫存緊張
  //   return 'success';
  // };

  const selectTicket = (row: ConcertTicketVo) => {
    cartStore.concertTicketToCartVoAssembler(row);
    router.push('/concert/purchaseTicket2');
    // dialogVisible.value = true;
  };

  // const confirmBooking = () => {
  //   dialogVisible.value = false;
  //   ElMessage.success(`已選取 ${selectedRow.value.areaName}，準備跳轉...`);
  // };

  // 在組件掛載後執行
  onMounted(() => {
    fetchTicketData();
  });
</script>

<style type="text/css" scoped>
  .purchaseTicket1 {
    height: 80vh;
    max-width: 1200px;
    margin: 150px auto;
  }
</style>
