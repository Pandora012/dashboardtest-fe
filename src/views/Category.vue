<template>
  <div class="category-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">Kategori</h1>
        <span class="category-count">{{ categories.length }} Kategori</span>
      </div>
      <button class="btn-add" @click="openCreate">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Tambah Kategori
      </button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="state-box">
      <div class="spinner"></div>
      <p>Memuat kategori...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="state-box error">
      <p>⚠️ {{ error }}</p>
      <button @click="loadCategories">Coba Lagi</button>
    </div>

    <!-- Empty -->
    <div v-else-if="categories.length === 0" class="state-box">
      <p>📭 Belum ada kategori tersedia.</p>
    </div>

    <!-- Tabel -->
    <div v-else class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Kategori</th>
            <th>Dibuat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(cat, index) in categories" :key="cat.id">
            <td class="td-no">{{ index + 1 }}</td>
            <td>
              <span class="category-badge">{{ cat.name }}</span>
            </td>
            <td class="td-date">{{ formatDate(cat.created_at) }}</td>
            <td class="td-action">
              <button class="btn-edit" @click="openEdit(cat)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit
              </button>
              <button class="btn-delete" @click="confirmDelete(cat)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal create/edit -->
    <CategoryModal v-if="showModal" :is-edit="isEdit" :initial="editTarget" :saving="saving" @close="showModal = false" @save="handleSave" />

    <!-- Modal hapus -->
    <CategoryDeleteModal v-if="showDeleteModal" :target="deleteTarget" :deleting="deleting" @close="showDeleteModal = false" @confirm="handleDelete" />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useCategory } from "@/composables/useCategory";
import CategoryModal from "@/components/category/CategoryModal.vue";
import CategoryDeleteModal from "@/components/category/CategoryDeleteModal.vue";

const { categories, loading, error, loadCategories, saveCategory, doDelete } = useCategory();

const showModal = ref(false);
const showDeleteModal = ref(false);
const isEdit = ref(false);
const saving = ref(false);
const deleting = ref(false);
const editTarget = ref({});
const deleteTarget = ref(null);

function formatDate(dateStr) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function openCreate() {
  isEdit.value = false;
  editTarget.value = {};
  showModal.value = true;
}

function openEdit(cat) {
  isEdit.value = true;
  editTarget.value = cat;
  showModal.value = true;
}

function confirmDelete(cat) {
  deleteTarget.value = cat;
  showDeleteModal.value = true;
}

async function handleSave(form) {
  saving.value = true;
  try {
    await saveCategory(isEdit.value, editTarget.value?.id, form);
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

onMounted(loadCategories);
</script>

<style scoped>
.category-page {
  padding: 32px;
  width: 100%;
  box-sizing: border-box;
}

/* ── Header ── */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-title {
  color: white;
  font-size: 26px;
  font-weight: 700;
  margin: 0;
}

.category-count {
  background: rgba(108, 99, 255, 0.12);
  color: #a78bfa;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid rgba(108, 99, 255, 0.25);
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
  transition: all 0.2s;
}
.btn-add:hover {
  background: #5b52e0;
  transform: translateY(-1px);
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

/* ── Tabel ── */
.table-wrapper {
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 14px;
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead tr {
  border-bottom: 1px solid #1e293b;
}

th {
  padding: 14px 20px;
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #475569;
}

td {
  padding: 14px 20px;
  font-size: 14px;
  color: #e2e8f0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

tbody tr:last-child td {
  border-bottom: none;
}
tbody tr:hover td {
  background: rgba(255, 255, 255, 0.02);
}

.td-no {
  color: #475569;
  font-size: 13px;
  width: 60px;
}
.td-date {
  color: #64748b;
  font-size: 13px;
}
.td-action {
  width: 160px;
}

.category-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(108, 99, 255, 0.1);
  color: #a78bfa;
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 500;
}

/* ── Aksi ── */
.td-action {
  display: flex;
  gap: 8px;
  align-items: center;
}

.btn-edit {
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.25);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-edit:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.5);
}

.btn-delete {
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-delete:hover {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.5);
}
</style>
