# 🎓 LMS Adhivasin — Vue 3 Dashboard

Dashboard Learning Management System dibangun dengan Vue 3 + Vite.

---

## 📁 Struktur Folder

```
lms-adhivasin/
│
├── index.html                  ← Entry point HTML
├── vite.config.js              ← Konfigurasi Vite + alias @
├── package.json                ← Daftar dependencies
│
└── src/
    ├── main.js                 ← Mount Vue app + import CSS
    ├── App.vue                 ← Komponen ROOT (merakit semua)
    │
    ├── assets/
    │   └── css/
    │       ├── variables.css   ← CSS variables warna & reset global
    │       ├── sidebar.css     ← Style sidebar kiri
    │       ├── topbar.css      ← Style header/topbar
    │       ├── dashboard.css   ← Style hero, modul, tabel nilai
    │       └── rightsidebar.css← Style user card, kalender, jadwal
    │
    ├── components/
    │   ├── Sidebar.vue         ← Sidebar navigasi kiri
    │   ├── Topbar.vue          ← Header dengan search & avatar
    │   ├── HeroBanner.vue      ← Banner kursus aktif
    │   ├── ModulGrid.vue       ← Grid 3 kartu modul
    │   ├── NilaiTable.vue      ← Tabel ranking peserta
    │   ├── UserCard.vue        ← Kartu profil user
    │   ├── CalendarWidget.vue  ← Kalender mini
    │   └── JadwalList.vue      ← Daftar jadwal pemateri
    │
    ├── data/
    │   └── lmsData.js          ← Semua data dummy (siap diganti API)
    │
    └── composables/
        ├── useCalendar.js      ← Logic kalender (reusable)
        └── useRank.js          ← Helper warna badge rank
```

---

## 🚀 Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd lms-adhivasin

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser → http://localhost:5173
```

---

## 🔧 Cara Build untuk Production

```bash
npm run build
# Hasil build ada di folder /dist
```

---

## 💡 Konsep Vue yang Dipakai

| Konsep | File | Penjelasan |
|--------|------|------------|
| `ref()` | App.vue | State reaktif (activeNav, searchQuery) |
| `computed()` | App.vue, composables | Data turunan otomatis |
| `defineProps` | Semua komponen | Menerima data dari parent |
| `defineEmits` | Semua komponen | Mengirim event ke parent |
| `v-model` | App.vue | Two-way binding search & nav |
| `v-for` | ModulGrid, NilaiTable, dll | Render list dari array |
| `:class` | Sidebar, NilaiTable | Class dinamis |
| `@click` | Semua komponen | Event handler |
| Composables | useCalendar, useRank | Logic reusable |

---

## 🔌 Mengganti Data Dummy dengan API

Di `src/data/lmsData.js`, ganti data statis dengan fetch API:

```js
// Contoh: ambil data peserta dari API
export async function fetchPeserta() {
  const res = await fetch('https://api.lms.com/peserta')
  return await res.json()
}
```

Lalu di `App.vue`:
```js
import { onMounted } from 'vue'
import { fetchPeserta } from '@/data/lmsData.js'

const peserta = ref([])

onMounted(async () => {
  peserta.value = await fetchPeserta()
})
```

---

## 🎨 Mengganti Tema Warna

Edit `src/assets/css/variables.css`:

```css
:root {
  --accent:  #6c63ff;  /* Warna utama (ungu) */
  --accent2: #ff6584;  /* Warna aksen 2 (merah muda) */
  --accent3: #43e97b;  /* Warna aksen 3 (hijau) */
}
```

Ubah nilai hex sesuai brand Anda — semua komponen otomatis ikut berubah!
