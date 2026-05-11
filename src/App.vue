<script setup lang="ts">
  import { RouterView } from 'vue-router';
  import NavBar from './components/NavBar.vue';
  import FooterBar from './components/FooterBar.vue';
  import LoadingPage from './views/LoadingPage.vue';
</script>

<template>
  <div id="app-container">
    <NavBar />
    <el-container>
      <el-main class="main-content">
        <RouterView />
      </el-main>
    </el-container>
    <FooterBar />

    <LoadingPage />
  </div>
</template>

<style lang="css">
  .main-content {
    padding: 0;
  }
</style>
