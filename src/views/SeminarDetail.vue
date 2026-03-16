<template>
  <div class="detail-page">
    <!-- Tombol kembali -->
    <button class="btn-back" @click="$router.push('/dashboard')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 12H5M12 5l-7 7 7 7" />
      </svg>
      Kembali
    </button>

    <!-- Loading -->
    <div v-if="loading" class="state-box">
      <div class="spinner"></div>
      <p>Memuat detail seminar...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="state-box error">
      <p>⚠️ {{ error }}</p>
      <button @click="loadDetail">Coba Lagi</button>
    </div>

    <!-- Konten -->
    <div v-else-if="seminar" class="detail-wrapper">
      <!-- Gambar -->
      <div class="detail-image-wrapper">
        <img v-if="seminar.image_url" :src="seminar.image_url" :alt="seminar.title" class="detail-image" @error="onImageError" />
        <div v-else class="detail-image-placeholder">🖼️</div>
      </div>

      <!-- Konten kanan -->
      <div class="detail-content">
        <!-- Badge kategori -->
        <span v-if="seminar.category" class="category-badge">
          {{ seminar.category.name }}
        </span>

        <!-- Judul -->
        <h1 class="detail-title">{{ seminar.title }}</h1>

        <!-- Meta info -->
        <div class="detail-meta">
          <div class="meta-item">
            <div class="meta-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div class="meta-info">
              <span class="meta-label">Mentor</span>
              <span class="meta-value">{{ seminar.mentor }}</span>
            </div>
          </div>

          <div class="meta-item">
            <div class="meta-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div class="meta-info">
              <span class="meta-label">Jadwal</span>
              <span class="meta-value">{{ formatDate(seminar.schedule) }}</span>
            </div>
          </div>

          <div class="meta-item">
            <div class="meta-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div class="meta-info">
              <span class="meta-label">Kategori</span>
              <span class="meta-value">{{ seminar.category?.name ?? "-" }}</span>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="divider"></div>

        <!-- Deskripsi -->
        <div class="detail-section">
          <h3 class="section-label">Deskripsi</h3>
          <p class="detail-description">{{ seminar.content }}</p>
        </div>

        <!-- Tombol aksi -->
        <div class="detail-actions">
          <button class="btn-edit-detail" @click="$router.push('/dashboard')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Kembali ke Seminar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getSeminarDetail } from "@/services/seminar";

const route = useRoute();
const seminar = ref(null);
const loading = ref(true);
const error = ref(null);

function formatDate(dateStr) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function onImageError(e) {
  e.target.style.display = "none";
  e.target.parentElement.classList.add("no-image");
}

async function loadDetail() {
  loading.value = true;
  error.value = null;
  try {
    const res = await getSeminarDetail(route.params.id);
    // Sesuaikan struktur response
    seminar.value = res.data ?? res;
  } catch (err) {
    error.value = err.message || "Gagal memuat detail seminar";
  } finally {
    loading.value = false;
  }
}

onMounted(loadDetail);
</script>

<style scoped>
.detail-page {
  padding: 32px;
  width: 100%;
  box-sizing: border-box;
}

/* ── Tombol kembali ── */
.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid #1e293b;
  color: #94a3b8;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 28px;
  transition: all 0.2s;
}

.btn-back:hover {
  background: #1e293b;
  color: white;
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

/* ── Layout detail ── */
.detail-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

@media (max-width: 900px) {
  .detail-wrapper {
    grid-template-columns: 1fr;
  }
}

/* ── Gambar ── */
.detail-image-wrapper {
  border-radius: 16px;
  overflow: hidden;
  background: #1e293b;
  aspect-ratio: 16/9;
  position: sticky;
  top: 20px;
}

.detail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.detail-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  min-height: 300px;
}

/* ── Konten ── */
.detail-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.category-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(108, 99, 255, 0.12);
  color: #a78bfa;
  border: 1px solid rgba(108, 99, 255, 0.25);
  border-radius: 20px;
  padding: 4px 14px;
  font-size: 12px;
  font-weight: 600;
  width: fit-content;
}

.detail-title {
  color: white;
  font-size: 26px;
  font-weight: 800;
  line-height: 1.3;
  margin: 0;
}

/* ── Meta ── */
.detail-meta {
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 18px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.meta-icon {
  width: 36px;
  height: 36px;
  background: rgba(108, 99, 255, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a78bfa;
  flex-shrink: 0;
}

.meta-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-label {
  font-size: 11px;
  color: #475569;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.meta-value {
  font-size: 14px;
  color: #e2e8f0;
  font-weight: 500;
}

/* ── Divider ── */
.divider {
  height: 1px;
  background: #1e293b;
}

/* ── Deskripsi ── */
.detail-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-label {
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin: 0;
}

.detail-description {
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.8;
  margin: 0;
}

/* ── Tombol aksi ── */
.detail-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-ai {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #6c63ff;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  flex: 1;
}

.btn-ai:hover {
  background: #5b52e0;
  transform: translateY(-1px);
}

.btn-edit-detail {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #1e293b;
  color: #94a3b8;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit-detail:hover {
  background: #334155;
  color: white;
}
</style>
