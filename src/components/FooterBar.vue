<script setup lang="ts">
  import { Phone, Message, Location } from '@element-plus/icons-vue';
  const currentYear = new Date().getFullYear();
</script>

<template>
  <el-footer class="footer-wrapper">
    <div class="footer-container">
      <el-row :gutter="20" justify="center" class="footer-main-row">
        <el-col :xs="24" :sm="8" class="footer-col">
          <el-card shadow="hover" class="footer-card">
            <el-text size="large" strong tag="h3" class="card-title">關於 Concert Hub</el-text>
            <p class="card-content">
              <el-text size="small" line-clamp="3">
                為全球音樂愛好者提供最便捷的演唱會購票平台，連結你與喜愛的藝人。
              </el-text>
            </p>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="8" class="footer-col">
          <el-card shadow="hover" class="footer-card">
            <el-text size="large" strong tag="h3" class="card-title">聯絡方式</el-text>
            <el-space direction="vertical" alignment="start" :size="8">
              <el-text size="small" class="contact-item">
                <el-icon><Phone /></el-icon> +886 123-456-798
              </el-text>
              <el-text size="small" class="contact-item">
                <el-icon><Message /></el-icon> support@concerthub.com
              </el-text>
              <el-text size="small" class="contact-item">
                <el-icon><Location /></el-icon> 新北市三重區重新路一段123號
              </el-text>
            </el-space>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="8" class="footer-col">
          <el-card shadow="hover" class="footer-card">
            <el-text size="large" strong tag="h3" class="card-title">關注我們</el-text>
            <el-space :size="20" wrap class="social-icons">
              <el-link underline="never" type="primary">FB</el-link>
              <el-link underline="never" type="info">𝕏</el-link>
              <el-link underline="never" type="danger">IG</el-link>
              <el-link underline="never" type="danger">YT</el-link>
            </el-space>
          </el-card>
        </el-col>
      </el-row>

      <el-divider class="footer-divider" />

      <el-row justify="center" class="footer-bottom-row">
        <el-col :span="24">
          <el-space direction="vertical" :size="12" alignment="center" class="bottom-container">
            <el-text size="small" type="info" class="copyright-text">
              © {{ currentYear }} Concert Hub · 版權所有
            </el-text>

            <el-space spacer="|" class="bottom-links">
              <el-link underline="never" href="#">服務條款</el-link>
              <el-link underline="never" href="#">隱私政策</el-link>
              <el-link underline="never" href="#">聯絡我們</el-link>
            </el-space>
          </el-space>
        </el-col>
      </el-row>
    </div>
  </el-footer>
</template>

<style scoped>
  /* 使用 Element Plus 的 CSS 變數，確保支援主題切換 */
  .footer-wrapper {
    background-color: #313e52;
    height: auto !important;
    padding: 20px 20px 20px 20px; /* 預留底部空間避免貼地 */
  }

  .footer-container {
    max-width: 1400px;
    margin: 0 auto;
  }

  .footer-main-row {
    /* 這裡可以放 row 的微調 */
  }

  .footer-col {
    margin-bottom: 20px; /* 手機版換行時的間距 */
  }

  .footer-card {
    height: 100%; /* 讓卡片等高 */
    border-radius: var(--el-border-radius-base);

    /* 深度選擇器處理 el-card 內部 padding */
    :deep(.el-card__body) {
      padding: 24px;
    }
  }

  .card-title {
    display: block;
    margin-top: 0;
    margin-bottom: 16px;
  }

  .card-content {
    margin: 0;
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .footer-divider {
    margin: 5px 0;
  }

  .bottom-container {
    width: 100%;
  }

  .copyright-text {
    letter-spacing: 0.5px;
  }

  /* 響應式微調 */
  @media (max-width: 768px) {
    .footer-wrapper {
      padding-bottom: 40px;
    }
  }
</style>
