<!-- ================================================
     FILE: src/components/UserCard.vue
     FUNGSI: Kartu profil user di sidebar kanan
     PROPS:  - name (String): nama user
             - subtitle (String): teks di bawah nama
     ================================================ -->

<template>
  <div class="user-card">

    <!-- Avatar dengan inisial -->
    <div class="user-avatar">{{ initials }}</div>

    <div class="user-greeting">Selamat Datang,</div>
    <div class="user-name">{{ name.toUpperCase() }}</div>
    <div class="user-sub">{{ subtitle }}</div>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    default: 'Juliana'
  },
  subtitle: {
    type: String,
    default: 'Di LMS by Adhivasin'
  }
})

// Ambil 1 huruf pertama nama
const initials = computed(() => props.name.charAt(0).toUpperCase())
</script>
