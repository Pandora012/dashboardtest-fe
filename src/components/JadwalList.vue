<!-- ================================================
     FILE: src/components/JadwalList.vue
     FUNGSI: Daftar jadwal pemateri di sidebar kanan
     PROPS:  - jadwal (Array): daftar jadwal
     EMIT:   - select: saat item jadwal diklik
     ================================================ -->

<template>
  <div class="jadwal-card">

    <div class="section-title" style="margin-bottom: 12px;">
      Jadwal Pemateri
    </div>

    <div
      v-for="item in jadwal"
      :key="item.title"
      class="jadwal-item"
      @click="$emit('select', item)"
    >
      <!-- Garis warna kiri -->
      <div
        class="jadwal-dot"
        :style="{ background: item.color, height: '40px' }"
      ></div>

      <!-- Info jadwal -->
      <div class="jadwal-info">
        <div class="jadwal-name">{{ item.title }}</div>
        <div class="jadwal-time">{{ item.time }}</div>
      </div>

      <!-- Panah kanan -->
      <div class="jadwal-arrow">›</div>
    </div>

  </div>
</template>

<script setup>
defineProps({
  jadwal: {
    type: Array,
    required: true,
    // Tiap item: { title, time, color }
  }
})

defineEmits(['select'])
</script>
