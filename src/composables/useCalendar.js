// ================================================
// FILE: src/composables/useCalendar.js
// FUNGSI: Logic kalender yang bisa dipakai ulang
//         di komponen manapun (reusable composable)
// ================================================

import { ref, computed } from 'vue'

export function useCalendar() {
  // State bulan yang sedang ditampilkan
  const currentDate = ref(new Date())

  // Nama bulan dalam Bahasa Indonesia
  const bulanIndo = [
    'Januari','Februari','Maret','April','Mei','Juni',
    'Juli','Agustus','September','Oktober','November','Desember'
  ]

  // Judul kalender: "April 2025"
  const calTitle = computed(() => {
    const d = currentDate.value
    return `${bulanIndo[d.getMonth()]} ${d.getFullYear()}`
  })

  // Generate semua tanggal dalam bulan ini
  const calendarDays = computed(() => {
    const d = currentDate.value
    const year  = d.getFullYear()
    const month = d.getMonth()
    const today = new Date()

    // Hari pertama bulan ini (0=Minggu, 1=Senin, dst)
    const firstDay    = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    // Offset: geser ke Senin sebagai hari pertama
    const startOffset = firstDay === 0 ? 6 : firstDay - 1

    // Tanggal yang ada eventnya (bisa diganti dari API)
    const eventDays = [7, 14, 18, 25]

    const days = []

    // Isi sel kosong sebelum tanggal 1
    for (let i = 0; i < startOffset; i++) {
      days.push({ key: 'empty-' + i, date: null })
    }

    // Isi tanggal 1 sampai akhir bulan
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        key: i,
        date: i,
        isToday: (
          i === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear()
        ),
        hasEvent: eventDays.includes(i),
      })
    }

    return days
  })

  // Navigasi: bulan sebelumnya
  function prevMonth() {
    const d = currentDate.value
    currentDate.value = new Date(d.getFullYear(), d.getMonth() - 1, 1)
  }

  // Navigasi: bulan berikutnya
  function nextMonth() {
    const d = currentDate.value
    currentDate.value = new Date(d.getFullYear(), d.getMonth() + 1, 1)
  }

  return { calTitle, calendarDays, prevMonth, nextMonth }
}
