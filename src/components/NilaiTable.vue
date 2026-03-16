<!-- ================================================
     FILE: src/components/NilaiTable.vue
     FUNGSI: Tabel ranking dan nilai peserta
     PROPS:  - peserta (Array): data peserta yang sudah
               difilter dari parent
     ================================================ -->

<template>
  <div>
    <div class="section-title">Nilai Peserta</div>

    <div class="nilai-table">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Class</th>
            <th>Modul</th>
            <th>Point</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, index) in peserta" :key="p.name">

            <!-- Badge rank dengan warna berbeda -->
            <td>
              <div class="rank-badge" :class="rankClass(index + 1)">
                {{ index + 1 }}
              </div>
            </td>

            <td>{{ p.name }}</td>
            <td>{{ p.kelas }}</td>

            <!-- Tag modul berwarna -->
            <td>
              <span class="modul-tag" :class="p.modulTag">
                {{ p.modul }}
              </span>
            </td>

            <!-- Nilai point (hijau jika tinggi, kuning jika sedang) -->
            <td>
              <span class="nilai-score" :class="{ med: p.point < 1200 }">
                {{ p.point.toLocaleString() }} Point
              </span>
            </td>

          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
// Import composable rank helper
import { useRank } from '@/composables/useRank.js'

defineProps({
  peserta: {
    type: Array,
    required: true,
    // Tiap item: { name, kelas, modul, modulTag, point }
  }
})

// Gunakan composable, destruktur fungsi rankClass saja
const { rankClass } = useRank()
</script>
