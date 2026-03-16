<template>
  <aside class="sidebar">
    <!-- LOGO -->
    <div class="logo">
      <div class="logo-icon">A</div>
      <div class="logo-text">adhivas<span>indo</span></div>
    </div>

    <!-- MENU UTAMA -->
    <div class="nav-group">
      <div class="nav-label">Menu</div>

      <div
        v-for="item in filteredNavItems"
        :key="item.name"
        class="nav-item"
        :class="{ active: modelValue === item.name }"
        @click="
          goToMenu(item.name);
          $emit('update:modelValue', item.name);
        "
      >
        <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="item.icon"></svg>

        {{ item.label }}
      </div>

      <!-- MENU SEMINAR (HANYA ADMIN) -->
    </div>

    <!-- FOOTER -->
    <div class="sidebar-footer">
      <div class="logout-btn" @click="handleLogout">Log Out</div>
    </div>
  </aside>
</template>

<script setup>
import { logout } from "@/services/auth";
import { useRouter } from "vue-router";
import { computed } from "vue";
import { navItems } from "@/data/lmsData.js";

const router = useRouter();

const role = localStorage.getItem("role");

const filteredNavItems = computed(() => {
  return navItems.filter((item) => item.role.includes(role));
});

defineProps({
  modelValue: {
    type: String,
    required: true,
  },
});

function goToMenu(menu) {
  if (menu === "dashboard") {
    router.push("/dashboard");
  } else {
    router.push("/" + menu);
  }
}

async function handleLogout() {
  try {
    await logout();
  } catch (error) {
    console.log(error);
  }

  localStorage.removeItem("token");
  localStorage.removeItem("role");

  router.push("/login");
}
</script>
