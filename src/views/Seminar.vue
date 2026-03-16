<template>
  <div class="seminar-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">Seminar</h1>
        <span class="seminar-count">{{ total }} Seminar</span>
      </div>
      <div class="header-right">
        <div class="search-bar" :class="{ focused: isFocused }">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Cari seminar..." @focus="isFocused = true" @blur="isFocused = false" />
          <button v-if="searchQuery" class="clear-btn" @click="searchQuery = ''">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <button class="btn-add" @click="openCreate">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah Seminar
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="state-box">
      <div class="spinner"></div>
      <p>Memuat data seminar...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="state-box error">
      <p>⚠️ {{ error }}</p>
      <button @click="loadSeminars()">Coba Lagi</button>
    </div>

    <!-- Tidak ada hasil search -->
    <div v-else-if="filteredSeminars.length === 0 && searchQuery" class="state-box">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <p>
        Seminar "<strong>{{ searchQuery }}</strong
        >" tidak ditemukan
      </p>
      <button @click="searchQuery = ''">Tampilkan Semua</button>
    </div>

    <!-- Empty -->
    <div v-else-if="seminars.length === 0" class="state-box">
      <p>📭 Belum ada seminar tersedia.</p>
    </div>

    <!-- Grid -->
    <div v-else class="seminar-grid">
      <SeminarCard v-for="seminar in filteredSeminars" :key="seminar.id" :seminar="seminar" :highlight="highlight" :format-date="formatDate" @edit="openEdit" @delete="confirmDelete" />
    </div>

    <!-- Pagination -->
    <div v-if="!loading && lastPage > 1" class="pagination">
      <!-- Info -->
      <span class="pagination-info">
        Halaman {{ currentPage }} dari {{ lastPage }}
        <span class="pagination-total">({{ total }} seminar)</span>
      </span>

      <div class="pagination-controls">
        <!-- Tombol first -->
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(1)" title="Halaman pertama">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="11 17 6 12 11 7" />
            <polyline points="18 17 13 12 18 7" />
          </svg>
        </button>

        <!-- Tombol prev -->
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)" title="Halaman sebelumnya">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <!-- Nomor halaman -->
        <button
          v-for="page in visiblePages"
          :key="page"
          class="page-btn"
          :class="{
            active: page === currentPage,
            dots: page === '...',
          }"
          :disabled="page === '...'"
          @click="page !== '...' && goToPage(page)"
        >
          {{ page }}
        </button>

        <!-- Tombol next -->
        <button class="page-btn" :disabled="currentPage === lastPage" @click="goToPage(currentPage + 1)" title="Halaman berikutnya">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <!-- Tombol last -->
        <button class="page-btn" :disabled="currentPage === lastPage" @click="goToPage(lastPage)" title="Halaman terakhir">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="13 17 18 12 13 7" />
            <polyline points="6 17 11 12 6 7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Modal create/edit -->
    <SeminarModal v-if="showModal" :is-edit="isEdit" :initial="editTarget" :saving="saving" @close="showModal = false" @save="handleSave" />

    <!-- Modal hapus -->
    <SeminarDeleteModal v-if="showDeleteModal" :target="deleteTarget" :deleting="deleting" @close="showDeleteModal = false" @confirm="handleDelete" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useSeminar } from "@/composables/useSeminar";
import SeminarCard from "@/components/Seminar/SeminarCard.vue";
import SeminarModal from "@/components/Seminar/SeminarModal.vue";
import SeminarDeleteModal from "@/components/Seminar/SeminarDeleteModal.vue";

const { seminars, loading, error, searchQuery, isFocused, filteredSeminars, currentPage, lastPage, total, highlight, formatDate, loadSeminars, goToPage, saveSeminar, doDelete } = useSeminar();

// Generate halaman yang ditampilkan (dengan ellipsis)
const visiblePages = computed(() => {
  const pages = [];
  const total = lastPage.value;

  if (total <= 7) {
    // Tampilkan semua jika <= 7 halaman
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage.value > 3) pages.push("...");
    for (let i = Math.max(2, currentPage.value - 1); i <= Math.min(total - 1, currentPage.value + 1); i++) {
      pages.push(i);
    }
    if (currentPage.value < total - 2) pages.push("...");
    pages.push(total);
  }

  return pages;
});

const showModal = ref(false);
const showDeleteModal = ref(false);
const isEdit = ref(false);
const saving = ref(false);
const deleting = ref(false);
const editTarget = ref({});
const deleteTarget = ref(null);

function openCreate() {
  isEdit.value = false;
  editTarget.value = {};
  showModal.value = true;
}

function openEdit(seminar) {
  isEdit.value = true;
  editTarget.value = seminar;
  showModal.value = true;
}

function confirmDelete(seminar) {
  deleteTarget.value = seminar;
  showDeleteModal.value = true;
}

async function handleSave(form) {
  saving.value = true;
  try {
    await saveSeminar(isEdit.value, editTarget.value?.id, form);
    showModal.value = false;
  } catch (err) {
    alert("Gagal menyimpan: " + (err.response?.data?.message || err.message));
  } finally {
    saving.value = false;
  }
}

async function handleDelete() {
  deleting.value = true;
  try {
    await doDelete(deleteTarget.value.id);
    showDeleteModal.value = false;
  } catch (err) {
    alert("Gagal menghapus: " + (err.response?.data?.message || err.message));
  } finally {
    deleting.value = false;
  }
}

onMounted(() => loadSeminars(1));
</script>

<style scoped>
.seminar-page {
  padding: 32px;
  width: 100%;
  box-sizing: border-box;
}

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
  gap: 12px;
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

.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 9px 14px;
  width: 260px;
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

.btn-add {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #6c63ff;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 9px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}
.btn-add:hover {
  background: #5b52e0;
  transform: translateY(-1px);
}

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

@media (max-width: 640px) {
  .seminar-page {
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

:deep(.highlight) {
  background: rgba(108, 99, 255, 0.25);
  color: #c4b5fd;
  border-radius: 3px;
  padding: 0 2px;
  font-weight: 600;
}
</style>
