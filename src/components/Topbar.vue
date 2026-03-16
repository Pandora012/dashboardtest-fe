<!-- ================================================
     FILE: src/components/Topbar.vue
     FUNGSI: Header/navbar atas — search, notif, avatar
     PROPS:  - modelValue (string): isi search
     EMIT:   - update:modelValue: saat search berubah
     ================================================ -->

<template>
  <header class="topbar">

    <!-- Judul LMS -->
    <span class="lms-title">Learning Management System</span>

    <!-- Search bar — v-model dua arah dengan parent -->
    <div class="search-bar">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7a8399" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
      <input
        type="text"
        placeholder="Search class..."
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
      />
    </div>

    <!-- Icon buttons & avatar -->
    <div class="topbar-icons">

      <!-- Notifikasi -->
      <div class="icon-btn" title="Notifikasi">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
      </div>

      <!-- Pesan -->
      <div class="icon-btn" title="Pesan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>

      <!-- Avatar user (inisial) -->
      <div class="avatar" :title="userName">
        {{ initials }}
      </div>

    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // Nilai search dari parent
  modelValue: {
    type: String,
    default: ''
  },
  // Nama user lengkap
  userName: {
    type: String,
    default: 'Juliana'
  }
})

defineEmits(['update:modelValue'])

// Ambil inisial dari nama (contoh: "Juliana Lestari" → "JL")
const initials = computed(() => {
  return props.userName
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})
</script>
