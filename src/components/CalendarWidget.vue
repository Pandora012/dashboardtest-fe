<!-- ================================================
     FILE: src/components/CalendarWidget.vue
     FUNGSI: Widget kalender mini di sidebar kanan
             Navigasi bulan dengan prev/next
     ================================================ -->

<template>
  <div class="calendar-card">

    <!-- Header: nama bulan & tombol navigasi -->
    <div class="cal-header">
      <span class="cal-month">&lt; {{ calTitle }} &gt;</span>
      <div class="cal-nav">
        <button @click="prevMonth">‹</button>
        <button @click="nextMonth">›</button>
      </div>
    </div>

    <!-- Grid kalender -->
    <div class="cal-days">

      <!-- Label hari (M S S R K J S) -->
      <div
        v-for="hari in ['M','S','S','R','K','J','S']"
        :key="'label-' + hari + Math.random()"
        class="cal-day-label"
      >{{ hari }}</div>

      <!-- Tanggal tiap hari -->
      <div
        v-for="day in calendarDays"
        :key="day.key"
        class="cal-date"
        :class="{
          today:     day.isToday,
          'has-event': day.hasEvent,
        }"
      >{{ day.date || '' }}</div>

    </div>
  </div>
</template>

<script setup>
// Composable kalender dipakai di sini
import { useCalendar } from '@/composables/useCalendar.js'

const { calTitle, calendarDays, prevMonth, nextMonth } = useCalendar()
</script>
