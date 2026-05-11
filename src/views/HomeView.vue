<script setup lang="ts">
  import { ref, onMounted, watch } from 'vue';
  import { Microphone, Calendar, Location } from '@element-plus/icons-vue';
  import apiClient from '@/config/http';
  import type { GetConcertDto } from '@/types/ConcertDto/GetConcertDto.ts';
  import '../styles/concert.css';
  import type { HomePageConcertDto } from '@/types/ConcertDto/HomePageConcertDto.ts';
  import type { InitHomePageResponseDto } from '@/types/InitHomePageDto/InitHomePageResponseDto';
  import defaultImage from '@/assets/images/images.jpeg';
  import { ConcertStatus, ConcertStatusConfig } from '@/enums/ConcertStatus.ts';
  import { useLoadingStore } from '@/store/LoadingStore';

  import image1 from '@/assets/images/image1.jpeg';
  import { ElMessage } from 'element-plus';

  import { useCartStore } from '@/store/CartStore';
  import { useUserStore } from '@/store/UserStore';
  import { usePaymentMethodStore } from '@/store/PaymentMethodStore';
  import { useRouter } from 'vue-router';

  onMounted(async () => {
    const payload: GetConcertDto = initGetConcertPayload();
    await initHomePage();
    getConcert(payload);
  });

  const router = useRouter();
  const loadingStore = useLoadingStore();
  const userStore = useUserStore();

  const initGetConcertPayload = (): GetConcertDto => {
    const now = new Date();
    const startDate = now.toISOString().split('.')[0];
    const future = new Date();
    future.setDate(now.getDate() + 30);
    const endDate = future.toISOString().split('.')[0];

    return {
      title: null,
      cityId: null,
      categoryId: null,
      statusId: ConcertStatus.ON_SALE,
      performerId: null,
      venueId: null,
      startDate: startDate,
      endDate: endDate,
    };
  };

  const getConcert = async (payload: GetConcertDto) => {
    loadingStore.startLoading();
    homePageConcerts.value = [];
    const response = await apiClient.post('/cbsController/queryConcert', payload);
    await new Promise((resolve) => setTimeout(resolve, 500));
    homePageConcerts.value = response.data;
    loadingStore.stopLoading();
  };

  const usePaymentMethod = usePaymentMethodStore();

  const initHomePage = async () => {
    const response = await apiClient.post('/cbsController/initHomePage');
    initHomePageData.value = response.data;
    usePaymentMethod.setPaymentMethodList(initHomePageData.value.paymentMethodVoList);
  };

  const initHomePageData = ref<InitHomePageResponseDto>({
    venueVoList: [],
    cityVoList: [],
    concertStatusVoList: [],
    paymentMethodVoList: [],
  });

  const homePageConcerts = ref<HomePageConcertDto[]>([]);

  const searchKeyword = ref('');
  const selectedDateRange = ref<[string, string] | null>(null);
  const selectedVenue = ref<string | null>(null);

  const searchingType = ref('recently');
  const showAdvancedSearch = ref(false);

  const cartStore = useCartStore();

  watch(searchingType, (newValue) => {
    showAdvancedSearch.value = newValue === 'advanced';
    switch (newValue) {
      case 'recently':
        const payload: GetConcertDto = initGetConcertPayload();
        getConcert(payload);
        break;
      case 'all':
        getConcert({
          title: null,
          cityId: null,
          categoryId: null,
          statusId: null,
          performerId: null,
          venueId: null,
          //startDate: new Date().toISOString().split('.')[0],
          startDate: undefined,
          endDate: undefined,
        });
        break;
    }
  });

  const handleSearch = () => {
    let startDate: string | undefined;
    let endDate: string | undefined;

    if (selectedDateRange.value && selectedDateRange.value.length === 2) {
      const [start, end] = selectedDateRange.value;
      const startDateObj = new Date(start);
      const endDateObj = new Date(end);

      // 起始日期從當天的0點0分開始
      startDate = new Date(
        startDateObj.getFullYear(),
        startDateObj.getMonth(),
        startDateObj.getDate()
      )
        .toISOString()
        .split('.')[0];

      // 最終日期到23:59分
      endDate = new Date(
        endDateObj.getFullYear(),
        endDateObj.getMonth(),
        endDateObj.getDate(),
        23,
        59,
        59
      )
        .toISOString()
        .split('.')[0];
    }

    const payload: GetConcertDto = {
      title: searchKeyword.value || null,
      cityId: null,
      categoryId: null,
      statusId: null,
      performerId: null,
      venueId: selectedVenue.value || null,
      startDate: startDate,
      endDate: endDate,
    };

    getConcert(payload);
  };

  const resetForm = () => {
    searchKeyword.value = '';
    selectedDateRange.value = null;
    selectedVenue.value = null;
  };

  // 建立一個安全取得配置的方法
  const getStatusConfig = (status: any) => {
    // 檢查該 status 是否真的存在於我們的 Config 中
    const s = status as ConcertStatus;
    return ConcertStatusConfig[s] || { label: '未知狀態', type: 'info' };
  };

  // 定義日期限制邏輯
  const disabledDate = (time: Date) => {
    const now = new Date();

    // 計算 1 個月前 (設定為該月當天 00:00:00)
    const minDate = new Date();
    minDate.setMonth(now.getMonth() - 1);
    minDate.setHours(0, 0, 0, 0);

    // 計算 3 個月後 (設定為該月當天 23:59:59)
    const maxDate = new Date();
    maxDate.setMonth(now.getMonth() + 3);
    maxDate.setHours(23, 59, 59, 999);

    // 超出這個範圍的全部禁用 (return true)
    return time.getTime() < minDate.getTime() || time.getTime() > maxDate.getTime();
  };

  const handleBuyTicket = (concert: HomePageConcertDto) => {
    if (!userStore.checkLogin()) {
      ElMessage({
        message: '請先登入以購買演唱會門票。',
        type: 'warning',
      });
      router.push('/login');
      return;
    } else {
      if (concert.statusCode === ConcertStatusConfig[ConcertStatus.SOLD_OUT].label) {
        ElMessage({
          message: '很抱歉，這場演唱會已售罄。',
          type: 'warning',
        });
      } else {
        // 尚有票，將演唱會資訊塞入購物車並跳轉
        cartStore.concertToCartVoAssembler(concert);
        router.push('/concert/purchaseTicket');
      }
    }
  };
</script>

<template>
  <div class="concert-page">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-content">
        <h1>Concert Hub 演唱會訂票平台</h1>
        <p>發現最精彩的演唱會，預訂你的位置</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-container">
      <div class="search-concert-section">
        <el-radio-group v-model="searchingType">
          <el-radio-button value="recently">近期演出</el-radio-button>
          <el-radio-button value="all">全部節目</el-radio-button>
          <!-- <el-radio-button value="latest">最新上架</el-radio-button> -->
          <el-radio-button value="advanced">進階搜尋</el-radio-button>
        </el-radio-group>
      </div>

      <!-- Filter Section -->
      <div class="filter-section" v-show="showAdvancedSearch">
        <el-card class="filter-card">
          <template #header>
            <div class="card-header">
              <span>🔍 搜尋演唱會</span>
            </div>
          </template>

          <el-form
            :inline="true"
            :model="{ searchKeyword, selectedDateRange, selectedVenue }"
            class="demo-form-inline"
          >
            <el-form-item label="日期範圍">
              <el-date-picker
                v-model="selectedDateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="開始日期"
                end-placeholder="結束日期"
                :disabled-date="disabledDate"
                size="default"
                style="width: 300px"
              />
            </el-form-item>

            <el-form-item label="關鍵字">
              <el-input
                v-model="searchKeyword"
                placeholder="名稱或藝人"
                clearable
                style="width: 200px"
              />
            </el-form-item>

            <el-form-item label="場地">
              <el-select
                v-model="selectedVenue"
                placeholder="選擇場地"
                clearable
                style="width: 180px"
              >
                <el-option
                  v-for="venue in initHomePageData.venueVoList"
                  :key="venue.venueId"
                  :label="venue.name"
                  :value="venue.venueId"
                />
              </el-select>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSearch"> 搜尋 </el-button>
              <el-button type="info" @click="resetForm"> 重置 </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </div>

      <!-- Concert Grid -->
      <div class="concerts-section">
        <!-- <h1>{{ homePageConcerts.length }} 場演唱會</h1> -->

        <div v-if="homePageConcerts.length === 0" class="no-results">
          <el-empty description="未找到符合條件的演唱會" />
        </div>

        <div v-else class="concerts-grid">
          <el-card
            v-for="concert in homePageConcerts"
            :key="concert.concertId"
            class="concert-card"
            shadow="hover"
          >
            <!-- <div class="concert-image-wrapper">
              <el-image :src="defaultImage" fit="cover" class="concert-image">
                <template #error>
                  <div class="image-error-slot">
                    <span>暫無圖片</span>
                  </div>
                </template>
              </el-image>
              <div v-if="concert.statusCode === 'SOLD_OUT'" class="sold-out-badge">已售罄</div>
            </div> -->

            <div class="concert-info">
              <!-- <div class="concert-detail">
                <el-tag size="large" :type="getStatusConfig(concert.statusCode).type">
                  {{ concert.statusName }}
                </el-tag>
              </div> -->
              <div class="concert-detail">
                <h3>{{ concert.title }}</h3>
              </div>

              <div class="concert-detail">
                <el-icon class="detail-icon"><Microphone /></el-icon>
                <span class="artist-name">{{ concert.performerName }}</span>
              </div>

              <div class="concert-detail">
                <el-icon class="detail-icon"><Calendar /></el-icon>
                <span>{{ concert.concertDate }}</span>
              </div>

              <div class="concert-detail">
                <el-icon class="detail-icon"><Location /></el-icon>
                <span>{{ concert.venueName }}</span>
              </div>

              <div class="concert-footer button-center">
                <!-- <span class="concert-price">${{ 100 }}</span> -->
                <el-button
                  :type="
                    ConcertStatusConfig[concert.statusCode as keyof typeof ConcertStatusConfig]
                      ?.type
                  "
                  :disabled="concert.statusCode !== ConcertStatus.ON_SALE"
                  @click="handleBuyTicket(concert)"
                >
                  {{
                    ConcertStatusConfig[concert.statusCode as keyof typeof ConcertStatusConfig]
                      ?.label || '未知狀態'
                  }}
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .button-center {
    justify-content: center; /* 水平居中 */
  }
</style>
