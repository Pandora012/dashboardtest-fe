<template>
  <div class="dashboard-wrapper">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">Seminar</h1>
        <span class="seminar-count">{{ total }} Seminar</span>
      </div>
      <div class="header-right">
        <!-- Search -->
        <div class="search-bar" :class="{ focused: isFocused }">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Cari seminar..." @focus="isFocused = true" @blur="isFocused = false" @keyup.enter="applyFilter" />
          <button
            v-if="searchQuery"
            class="clear-btn"
            @click="
              searchQuery = '';
              applyFilter();
            "
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <!-- Filter kategori -->
        <div class="select-wrapper">
          <select v-model="filterCatId" @change="applyFilter">
            <option value="">Semua Kategori</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
          <svg class="select-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>

        <!-- Sort -->
        <div class="select-wrapper">
          <select v-model="sortType" @change="applyFilter">
            <option value="desc">Terbaru</option>
            <option value="asc">Terlama</option>
          </select>
          <svg class="select-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="state-box">
      <div class="spinner"></div>
      <p>Memuat seminar...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="state-box error">
      <p>⚠️ {{ error }}</p>
      <button @click="loadSeminars(1)">Coba Lagi</button>
    </div>

    <!-- Empty -->
    <div v-else-if="seminars.length === 0" class="state-box">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <p>{{ searchQuery ? `Seminar "${searchQuery}" tidak ditemukan` : "Belum ada seminar tersedia." }}</p>
      <button v-if="searchQuery || filterCatId" @click="resetFilter">Reset Filter</button>
    </div>

    <!-- Grid -->
    <div v-else class="seminar-grid">
      <div v-for="seminar in seminars" :key="seminar.id" class="seminar-card">
        <div class="seminar-image-wrapper">
          <img :src="seminar.image_url" :alt="seminar.title" class="seminar-image" @error="onImageError" />
        </div>
        <div class="seminar-body">
          <h3 class="seminar-title" v-html="highlight(seminar.title)"></h3>
          <div class="seminar-meta">
            <span class="meta-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span v-html="highlight(seminar.mentor)"></span>
            </span>
            <span class="meta-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {{ formatDate(seminar.schedule) }}
            </span>
          </div>
          <button class="btn-daftar" @click="$router.push('/seminar/' + seminar.id)">Detail Seminar</button>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="!loading && lastPage > 1" class="pagination">
      <span class="pagination-info">
        Halaman {{ currentPage }} dari {{ lastPage }}
        <span class="pagination-total">({{ total }} seminar)</span>
      </span>
      <div class="pagination-controls">
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(1)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="11 17 6 12 11 7" />
            <polyline points="18 17 13 12 18 7" />
          </svg>
        </button>
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button v-for="page in visiblePages" :key="page" class="page-btn" :class="{ active: page === currentPage, dots: page === '...' }" :disabled="page === '...'" @click="page !== '...' && goToPage(page)">{{ page }}</button>
        <button class="page-btn" :disabled="currentPage === lastPage" @click="goToPage(currentPage + 1)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
        <button class="page-btn" :disabled="currentPage === lastPage" @click="goToPage(lastPage)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="13 17 18 12 13 7" />
            <polyline points="6 17 11 12 6 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useSeminar } from "@/composables/useSeminar";
import { getCategories } from "@/services/seminar";

const router = useRouter();

const { seminars, loading, error, searchQuery, isFocused, sortBy, sortType, filterCatId, currentPage, lastPage, total, highlight, formatDate, loadSeminars, goToPage, applyFilter } = useSeminar();

const categories = ref([]);

const visiblePages = computed(() => {
  const pages = [];
  const t = lastPage.value;
  if (t <= 7) {
    for (let i = 1; i <= t; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage.value > 3) pages.push("...");
    for (let i = Math.max(2, currentPage.value - 1); i <= Math.min(t - 1, currentPage.value + 1); i++) {
      pages.push(i);
    }
    if (currentPage.value < t - 2) pages.push("...");
    pages.push(t);
  }
  return pages;
});

function resetFilter() {
  searchQuery.value = "";
  filterCatId.value = "";
  sortType.value = "desc";
  applyFilter();
}

function onImageError(e) {
  e.target.style.display = "none";
  e.target.parentElement.classList.add("no-image");
}

onMounted(async () => {
  loadSeminars(1);
  try {
    categories.value = await getCategories();
  } catch (e) {
    console.error("Gagal load kategori:", e);
  }
});
</script>

<style scoped>
.dashboard-wrapper {
  padding: 32px;
  flex: 1;
  box-sizing: border-box;
}

/* ── Header ── */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.page-title {
  color: white;
  font-size: 26px;
  font-weight: 700;
  margin: 0;
}

.seminar-count {
  background: rgba(108, 99, 255, 0.12);
  color: #a78bfa;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid rgba(108, 99, 255, 0.25);
}

/* ── Search ── */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 9px 14px;
  width: 220px;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
.search-bar.focused {
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.12);
}
.search-bar svg {
  color: #475569;
  flex-shrink: 0;
}
.search-bar input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #e2e8f0;
  font-size: 13px;
}
.search-bar input::placeholder {
  color: #334155;
}
.clear-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: #475569;
  display: flex;
  padding: 0;
}
.clear-btn:hover {
  color: #94a3b8;
}

/* ── Select ── */
.select-wrapper {
  position: relative;
}
.select-wrapper select {
  appearance: none;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 9px 32px 9px 14px;
  color: #e2e8f0;
  font-size: 13px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}
.select-wrapper select:focus {
  border-color: #6c63ff;
}
.select-wrapper select option {
  background: #1e293b;
  color: #e2e8f0;
}
.select-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #475569;
  pointer-events: none;
}

/* ── State ── */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 20px;
  color: #475569;
  font-size: 14px;
  text-align: center;
}
.state-box strong {
  color: white;
}
.state-box.error {
  color: #f87171;
}
.state-box button {
  background: #334155;
  color: #e2e8f0;
  border: none;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid rgba(108, 99, 255, 0.15);
  border-top-color: #6c63ff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ── Grid ── */
.seminar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}
@media (max-width: 1100px) {
  .seminar-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .seminar-grid {
    grid-template-columns: 1fr;
  }
}

/* ── Card ── */
.seminar-card {
  background: #0f172a;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.seminar-card:hover {
  transform: translateY(-4px);
  border-color: rgba(108, 99, 255, 0.35);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}

.seminar-image-wrapper {
  width: 100%;
  height: 160px;
  background: #1e293b;
  overflow: hidden;
}
.seminar-image-wrapper.no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}
.seminar-image-wrapper.no-image::after {
  content: "🖼️";
}
.seminar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s;
}
.seminar-card:hover .seminar-image {
  transform: scale(1.04);
}

.seminar-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.seminar-title {
  color: #f1f5f9;
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 10px;
  line-height: 1.4;
}
.seminar-meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 12px;
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 12px;
}
.meta-item svg {
  flex-shrink: 0;
  color: #6c63ff;
}

.btn-daftar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1e293b;
  color: #a78bfa;
  border: 1px solid rgba(108, 99, 255, 0.25);
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  margin-top: auto;
  transition: all 0.2s;
}
.btn-daftar:hover {
  background: rgba(108, 99, 255, 0.15);
  border-color: rgba(108, 99, 255, 0.5);
  color: #c4b5fd;
}

/* ── Pagination ── */
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 24px;
  border-top: 1px solid #1e293b;
}
.pagination-info {
  font-size: 13px;
  color: #475569;
}
.pagination-total {
  color: #334155;
  margin-left: 4px;
}
.pagination-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.page-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  padding: 0 6px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover:not(:disabled):not(.dots) {
  background: #1e293b;
  border-color: #334155;
  color: white;
}
.page-btn.active {
  background: #6c63ff;
  border-color: #6c63ff;
  color: white;
  font-weight: 700;
}
.page-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
.page-btn.dots {
  cursor: default;
  border-color: transparent;
  background: transparent;
}

:deep(.highlight) {
  background: rgba(108, 99, 255, 0.25);
  color: #c4b5fd;
  border-radius: 3px;
  padding: 0 2px;
  font-weight: 600;
}

@media (max-width: 640px) {
  .dashboard-wrapper {
    padding: 20px;
  }
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .header-right {
    width: 100%;
  }
  .search-bar {
    width: 100%;
  }
  .pagination {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
