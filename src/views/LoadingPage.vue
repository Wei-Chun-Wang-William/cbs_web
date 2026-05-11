<template>
  <div
    v-if="loadingStore.isLoading"
    v-loading="true"
    element-loading-background="rgba(0, 0, 0, 0.3)"
    class="loading-overlay"
  ></div>
</template>

<script setup lang="ts">
  import { useLoadingStore } from '@/store/LoadingStore';
  const loadingStore = useLoadingStore();
</script>

<style scoped>
  .loading-overlay {
    /* 鎖定全螢幕 */
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 9999;
    /* 確保滑鼠無法點擊下方的內容 */
    pointer-events: auto;
  }

  /* 覆蓋 Element Plus 預設的轉圈大小 (如果覺得太小再調) */
  :deep(.el-loading-spinner) {
    margin-top: -25px;
  }
</style>
