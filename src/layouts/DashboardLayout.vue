<template>
  <div class="layout">
    <Sidebar v-model="activeMenu" />

    <div class="main-area">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import Sidebar from "@/components/Sidebar.vue";

import { ref } from "vue";

const activeMenu = ref("dashboard");
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.main-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto; /* ← ganti dari overflow:hidden ke overflow-y:auto */
}
</style>
