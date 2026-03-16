<!-- ================================================
     FILE: src/components/ModulGrid.vue
     FUNGSI: Grid 3 kartu modul kompetensi
     PROPS:  - modules (Array): daftar modul
     EMIT:   - select: saat kartu modul diklik
     ================================================ -->

<template>
  <div>
    <div class="section-title">Modul Kompetensi</div>

    <div class="module-grid">
      <div
        v-for="mod in modules"
        :key="mod.name"
        class="module-card"
        :class="mod.theme"
        @click="$emit('select', mod)"
      >
        <!-- Gambar / emoji modul -->
        <div class="module-img">{{ mod.emoji }}</div>

        <!-- Nama modul (tag kecil) -->
        <div class="module-type">{{ mod.name }}</div>

        <!-- Judul / subtitle -->
        <div class="module-card-title">{{ mod.subtitle }}</div>

        <!-- Daftar materi -->
        <div class="materi-label">Materi Kompetensi</div>
        <ul class="materi-list">
          <li v-for="m in mod.materi" :key="m">{{ m }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modules: {
    type: Array,
    required: true,
    // Tiap item: { name, theme, emoji, subtitle, materi[] }
  }
})

defineEmits(['select'])
</script>
