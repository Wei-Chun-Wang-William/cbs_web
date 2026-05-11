<script setup lang="ts">
  import { onMounted, ref } from 'vue';
  import type { Stat, TeamMember, Value } from '@/types';
  import { ElMessage } from 'element-plus';
  import {
    Microphone,
    UserFilled,
    Location,
    Clock,
    Phone,
    Message,
    MapLocation,
  } from '@element-plus/icons-vue';
  import apiClient from '@/config/http';
  import type UserVo from '@/types/UserVo/UserVo';

  const userVoList = ref<UserVo[]>([]);

  onMounted(async () => {
    const response = await apiClient.post('cbsController/queryUsers');
    userVoList.value = response.data;
  });

  const stats = ref<Stat[]>([
    {
      icon: 'music',
      label: '演唱會數量',
      value: '0次',
      description: '已舉辦演唱會場次',
    },
    {
      icon: 'users',
      label: '用戶數量',
      value: '5位',
      description: '註冊用戶總數',
    },
    {
      icon: 'location',
      label: '城市覆蓋',
      value: '1個',
      description: '支援城市數量',
    },
    {
      icon: 'clock',
      label: '營運年限',
      value: '1年',
      description: '年的優質服務',
    },
  ]);

  const teamMembers = ref<TeamMember[]>([
    {
      name: 'William Wang',
      role: '執行長',
      image: '',
    },
    {
      name: 'Bob Chen',
      role: '技術總監',
      image: '',
    },
    {
      name: 'Carol Liu',
      role: '市場總監',
      image: '',
    },
    {
      name: 'David Zhang',
      role: '客服總監',
      image: '',
    },
  ]);

  const values = ref<Value[]>([
    {
      title: '客戶至上',
      description: '我們始終將客戶滿意度放在第一位，提供最優質的服務和支持。',
      icon: 'heart',
    },
    {
      title: '創新發展',
      description: '不斷創新技術，提升用戶體驗，推動行業進步。',
      icon: 'lightbulb',
    },
    {
      title: '誠信透明',
      description: '以誠信為基礎，透明公開所有信息，建立長期信任。',
      icon: 'shield',
    },
  ]);

  const email = ref('');

  // 圖標映射
  const getStatIcon = (iconName: string) => {
    const iconMap: Record<string, typeof Microphone> = {
      music: Microphone,
      users: UserFilled,
      location: Location,
      clock: Clock,
    };
    return iconMap[iconName] || Microphone;
  };

  const getValueIcon = (iconName: string) => {
    const iconMap: Record<string, typeof Phone> = {
      heart: Phone,
      lightbulb: Microphone,
      shield: Location,
    };
    return iconMap[iconName] || Microphone;
  };

  // const handleSubscribe = () => {
  //   if (email.value) {
  //     ElMessage.success('感謝訂閱！');
  //     email.value = '';
  //   } else {
  //     ElMessage.warning('請輸入電子郵件地址');
  //   }
  // };
</script>

<template>
  <div class="about-page">
    <!-- Hero Section -->
    <div class="hero-section">
      <h1 class="hero-title">關於 Concert Hub</h1>
      <p class="hero-subtitle">為全球音樂愛好者提供最便捷、安全的演唱會購票平台</p>
    </div>

    <!-- Main Content -->
    <div class="about-container">
      <!-- Section 1: 介紹 -->
      <div class="about-section">
        <div class="section-header">
          <h2>我們的故事</h2>
          <el-divider />
        </div>

        <el-row :gutter="30">
          <el-col :xs="24" :sm="24" :md="24" :lg="24">
            <div class="story-text">
              <p>
                Concert Hub
                創立於2025年，致力於為全球音樂愛好者提供最便捷的演唱會購票體驗。我們相信音樂的力量能連結人心，而每一次演唱會都是回憶中最珍貴的一刻。
              </p>
              <p>
                過去1年來，我們與數千位藝人合作，為超過50萬用戶提供服務，在亞洲地區建立了領先的購票平台。我們的使命是消除購票的複雜性，讓每個人都能輕鬆享受現場音樂的魅力。
              </p>
              <p>
                我們的團隊由一群熱愛音樂和技術的專業人士組成，我們每天都在努力創新，以提供更好的服務。
              </p>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- Section 2: 統計數據 -->
      <div class="stats-section">
        <div class="section-header">
          <h2>我們的成績</h2>
          <el-divider />
        </div>

        <el-row :gutter="20">
          <el-col v-for="stat in stats" :key="stat.label" :xs="24" :sm="12" :md="6" :lg="6">
            <el-card class="stat-card" shadow="hover">
              <div class="stat-content">
                <div class="stat-icon">
                  <el-icon>
                    <component :is="getStatIcon(stat.icon)" />
                  </el-icon>
                </div>
                <h3 class="stat-value">{{ stat.value }}</h3>
                <p class="stat-label">{{ stat.label }}</p>
                <p class="stat-description">{{ stat.description }}</p>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- Section 3: 核心價值 -->
      <div class="values-section">
        <div class="section-header">
          <h2>我們的核心價值</h2>
          <el-divider />
        </div>

        <el-row :gutter="30">
          <el-col v-for="value in values" :key="value.title" :xs="24" :sm="24" :md="8" :lg="8">
            <el-card class="value-card" shadow="hover">
              <div class="value-content">
                <div class="value-icon">
                  <el-icon>
                    <component :is="getValueIcon(value.icon)" />
                  </el-icon>
                </div>
                <h3>{{ value.title }}</h3>
                <p>{{ value.description }}</p>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- Section 4: 團隊 -->
      <div class="team-section">
        <div class="section-header">
          <h2>領導團隊</h2>
          <el-divider />
        </div>

        <el-row :gutter="20">
          <el-col
            v-for="member in teamMembers"
            :key="member.name"
            :xs="24"
            :sm="12"
            :md="6"
            :lg="6"
          >
            <el-card class="team-card" shadow="hover">
              <el-image :src="member.image" fit="cover" class="team-image" />
              <div class="team-info">
                <h4>{{ member.name }}</h4>
                <p>{{ member.role }}</p>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- Section 5: 聯絡我們 -->
      <!-- <div class="contact-section">
        <div class="section-header">
          <h2>聯絡我們</h2>
          <el-divider />
        </div>

        <el-row :gutter="30">
          <el-col :xs="24" :sm="24" :md="8" :lg="8">
            <el-card shadow="hover">
              <template #header>
                <div class="contact-header">
                  <el-icon><Phone /></el-icon>
                  <span>電話</span>
                </div>
              </template>
              <p>+886 2 1234-5678</p>
              <p class="text-secondary">工作時間：09:00-18:00</p>
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8">
            <el-card shadow="hover">
              <template #header>
                <div class="contact-header">
                  <el-icon><Message /></el-icon>
                  <span>電子信箱</span>
                </div>
              </template>
              <p>support@concerthub.com</p>
              <p class="text-secondary">24小時內回覆</p>
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8">
            <el-card shadow="hover">
              <template #header>
                <div class="contact-header">
                  <el-icon><MapLocation /></el-icon>
                  <span>地址</span>
                </div>
              </template>
              <p>新北市三重區中央北路87號66樓</p>
              <p class="text-secondary">Concert Hub 總部</p>
            </el-card>
          </el-col>
        </el-row>
      </div> -->

      <!-- Call to Action -->
      <!-- <div class="cta-section">
        <el-card class="cta-card">
          <div class="cta-content">
            <h2>加入我們的社群</h2>
            <p>訂閱我們的電子報，獲取最新的演唱會資訊和獨家優惠</p>
            <div class="cta-input-group">
              <el-input
                v-model="email"
                placeholder="輸入你的電子郵件"
                clearable
                class="cta-input"
              />
              <el-button type="primary" size="large" @click="handleSubscribe">訂閱</el-button>
            </div>
          </div>
        </el-card>
      </div> -->

      <!-- Footer Links -->
      <!-- <div class="footer-links-section">
        <el-divider />
        <div class="footer-content">
          <p>© 2026 Concert Hub · 所有版權所有</p>
          <div class="footer-links">
            <el-link href="javascript:void(0)">服務條款</el-link>
            <el-divider direction="vertical" />
            <el-link href="javascript:void(0)">隱私政策</el-link>
            <el-divider direction="vertical" />
            <el-link href="javascript:void(0)">常見問題</el-link>
            <el-divider direction="vertical" />
            <el-link href="javascript:void(0)">聯絡我們</el-link>
          </div>
        </div>
      </div> -->
    </div>
  </div>
</template>

<style scoped>
  .about-page {
    min-height: 100vh;
    background: #f5f7fa;
    padding-bottom: 40px;
  }

  .hero-section {
    background-color: #2563eb;
    color: white;
    padding: 80px 20px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .hero-title {
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 15px 0;
    animation: slideDown 0.6s ease;
  }

  .hero-subtitle {
    font-size: 18px;
    opacity: 0.95;
    margin: 0;
    animation: slideUp 0.6s ease;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .about-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0;
  }

  .section-header {
    margin-top: 20px;
    margin-bottom: 20px;
  }

  .section-header h2 {
    font-size: 32px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 20px 0;
  }

  .story-text {
    color: #555;
    line-height: 1.8;
    font-size: 15px;
  }

  .story-text p {
    margin-bottom: 20px;
    text-align: justify;
  }

  .story-image {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  /* Stats Section */
  .stats-section {
    margin-top: 10px;
    padding: 10px 20px;
    background: white;
  }

  .stat-card {
    height: 100%;
    border: none;
    border-radius: 12px;
    transition: all 0.3s ease;
  }

  .stat-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
  }

  .stat-content {
    text-align: center;
    padding: 20px 0;
  }

  .stat-icon {
    font-size: 48px;
    color: #667eea;
    margin-bottom: 15px;
    display: block;
    height: 60px;
    line-height: 60px;
  }

  .stat-value {
    font-size: 32px;
    font-weight: 700;
    color: #2c3e50;
    margin: 10px 0;
  }

  .stat-label {
    font-size: 16px;
    font-weight: 600;
    color: #667eea;
    margin: 10px 0 5px 0;
  }

  .stat-description {
    font-size: 13px;
    color: #999;
    margin: 0;
  }

  /* Values Section */
  .values-section {
    padding: 20px 20px;
  }

  .value-card {
    height: 100%;
    border: none;
    border-radius: 12px;
    transition: all 0.3s ease;
    background: white;
  }

  .value-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
  }

  .value-content {
    text-align: center;
    padding: 20px 0;
  }

  .value-icon {
    font-size: 48px;
    margin-bottom: 15px;
    display: inline-block;
    width: 80px;
    height: 80px;
    line-height: 80px;
    border-radius: 50%;
    background-color: #2563eb;
    color: white;
  }

  .value-card h3 {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
    margin: 15px 0 10px 0;
  }

  .value-card p {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
  }

  /* Team Section */
  .team-section {
    margin-top: 30px;
    padding: 10px 20px;
    background: white;
  }

  .team-card {
    border: none;
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;
  }

  .team-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
  }

  .team-image {
    width: 100%;
    height: 200px;
    display: block;
  }

  .team-info {
    padding: 20px;
    text-align: center;
  }

  .team-info h4 {
    font-size: 16px;
    font-weight: 600;
    color: #2c3e50;
    margin: 0 0 5px 0;
  }

  .team-info p {
    font-size: 13px;
    color: #667eea;
    margin: 0;
  }

  /* Contact Section */
  .contact-section {
    padding: 60px 20px;
  }

  .contact-header {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 16px;
    font-weight: 600;
    color: #2c3e50;
  }

  .contact-header i {
    font-size: 20px;
    color: #667eea;
  }

  .contact-section p {
    margin: 10px 0;
    color: #555;
    font-size: 14px;
  }

  .text-secondary {
    color: #999;
    font-size: 12px;
  }

  /* Footer Links Section */
  .footer-links-section {
    padding: 40px 20px;
    background: #f5f7fa;
  }

  .footer-content {
    max-width: 1400px;
    margin: 0 auto;
    text-align: center;
  }

  .footer-content > p {
    color: #666;
    font-size: 14px;
    margin: 15px 0;
  }

  .footer-links {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 0;
  }

  .footer-links :deep(.el-link) {
    margin: 0 5px;
    color: #667eea;
    font-size: 14px;
  }

  .footer-links :deep(.el-divider--vertical) {
    margin: 0 10px;
    height: 16px;
  }

  /* CTA Section */
  .cta-section {
    padding: 60px 20px;
    background: white;
  }

  .cta-card {
    border: none;
    border-radius: 12px;
    background-color: #2563eb;
    color: white;
  }

  .cta-content {
    text-align: center;
    padding: 40px 20px;
  }

  .cta-content h2 {
    font-size: 28px;
    font-weight: 700;
    margin: 0 0 10px 0;
  }

  .cta-content p {
    font-size: 16px;
    opacity: 0.95;
    margin: 0 0 25px 0;
  }

  .cta-input-group {
    max-width: 500px;
    margin: 0 auto;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .cta-input {
    flex: 1;
    min-width: 200px;
  }

  .cta-input :deep(.el-input__wrapper) {
    border-radius: 6px;
    background: white;
  }

  .cta-section .el-button {
    border-radius: 6px;
    background: white;
    color: #667eea;
    font-weight: 600;
    border: none;
    white-space: nowrap;
  }

  .cta-section .el-button:hover {
    background: #f5f7fa;
    color: #667eea;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .hero-title {
      font-size: 32px;
    }

    .hero-subtitle {
      font-size: 14px;
    }

    .hero-section {
      padding: 50px 20px;
    }

    .about-section,
    .stats-section,
    .values-section,
    .team-section,
    .contact-section,
    .cta-section {
      padding: 40px 20px;
    }

    .section-header h2 {
      font-size: 24px;
    }

    .cta-input-group {
      flex-direction: column;
      max-width: 100%;
    }

    .cta-input {
      width: 100%;
      min-width: auto;
    }
  }

  @media (max-width: 480px) {
    .hero-title {
      font-size: 24px;
    }

    .story-text {
      font-size: 14px;
    }
  }
</style>
