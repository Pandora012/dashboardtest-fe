<!-- ================================================
     FILE: src/components/HeroBanner.vue
     FUNGSI: Banner kursus aktif di bagian atas dashboard
     PROPS:  - course (Object): data kursus aktif
     EMIT:   - start: saat tombol "Mulai Learning" diklik
     ================================================ -->

<template>
  <div class="hero-banner">

    <!-- Tag kategori -->
    <div class="hero-tag">{{ course.tag }}</div>

    <!-- Judul kursus -->
    <div class="hero-title">{{ course.title }}</div>

    <!-- Deskripsi singkat -->
    <p class="hero-desc">{{ course.desc }}</p>

    <!-- Meta info: instruktur & tanggal -->
    <div class="hero-meta">
      <span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
        Pemandu By {{ course.instructor }}
      </span>
      <span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        {{ course.date }}
      </span>
    </div>

    <!-- Tombol mulai -->
    <button class="btn-start" @click="$emit('start')">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="5 3 19 12 5 21 5 3"/>
      </svg>
      MULAI LEARNING
    </button>

  </div>
</template>

<script setup>
defineProps({
  course: {
    type: Object,
    required: true,
    // Struktur yang dibutuhkan:
    // { tag, title, desc, instructor, date }
  }
})

defineEmits(['start'])
</script>
