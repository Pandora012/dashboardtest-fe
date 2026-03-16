<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h3>{{ isEdit ? "Edit Seminar" : "Tambah Seminar" }}</h3>
        <button class="modal-close" @click="$emit('close')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div class="modal-body">
        <!-- Upload Gambar -->
        <div class="form-group">
          <label>Gambar Seminar</label>
          <div class="image-preview" :class="{ 'has-image': previewUrl }" @click="triggerFileInput">
            <img v-if="previewUrl" :src="previewUrl" class="preview-img" />
            <div v-else class="preview-placeholder">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Klik untuk upload gambar</span>
              <span class="preview-hint">JPG, PNG, WEBP — Maks 2MB</span>
            </div>
            <div v-if="previewUrl" class="preview-overlay">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              <span>Ganti Gambar</span>
            </div>
          </div>
          <input ref="fileInputRef" type="file" accept="image/jpeg,image/png,image/webp" style="display: none" @change="onFileChange" />
          <div v-if="form.image" class="file-info">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ form.image.name }} ({{ formatFileSize(form.image.size) }})
            <button class="remove-image" @click.stop="removeImage">Hapus</button>
          </div>
          <span v-if="errors.image" class="form-error">{{ errors.image }}</span>
        </div>

        <!-- Judul -->
        <div class="form-group">
          <label>Judul Seminar</label>
          <input v-model="form.title" type="text" placeholder="Masukkan judul seminar" />
          <span v-if="errors.title" class="form-error">{{ errors.title }}</span>
        </div>

        <!-- Kategori -->
        <div class="form-group">
          <label>Kategori</label>
          <div class="select-wrapper">
            <select v-model="form.category_id" :disabled="loadingCategories">
              <option value="" disabled>
                {{ loadingCategories ? "Memuat kategori..." : "Pilih kategori" }}
              </option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
            <svg class="select-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <span v-if="errors.category_id" class="form-error">{{ errors.category_id }}</span>
        </div>

        <!-- Mentor -->
        <div class="form-group">
          <label>Mentor</label>
          <input v-model="form.mentor" type="text" placeholder="Nama mentor" />
          <span v-if="errors.mentor" class="form-error">{{ errors.mentor }}</span>
        </div>

        <!-- Jadwal -->
        <div class="form-group">
          <label>Jadwal</label>
          <input v-model="form.schedule" type="date" />
          <span v-if="errors.schedule" class="form-error">{{ errors.schedule }}</span>
        </div>

        <!-- Konten -->
        <div class="form-group">
          <label>Konten</label>
          <textarea v-model="form.content" rows="4" placeholder="Deskripsi seminar..."></textarea>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-cancel" @click="$emit('close')">Batal</button>
        <button class="btn-save" :disabled="saving" @click="handleSave">
          <div v-if="saving" class="spinner-sm"></div>
          {{ saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { getCategories } from "@/services/seminar";

const props = defineProps({
  isEdit: { type: Boolean, default: false },
  initial: { type: Object, default: () => ({}) },
  saving: { type: Boolean, default: false },
});

const emit = defineEmits(["close", "save"]);

const fileInputRef = ref(null);
const previewUrl = ref("");
const errors = ref({});
const categories = ref([]);
const loadingCategories = ref(false);

const form = ref({
  title: "",
  mentor: "",
  schedule: "",
  content: "",
  category_id: "",
  image: null,
});

// Load categories saat modal dibuka
onMounted(async () => {
  loadingCategories.value = true;
  try {
    const res = await getCategories();
    categories.value = res; // ← hapus .data, langsung res
  } catch (err) {
    console.error("Gagal load kategori:", err);
  } finally {
    loadingCategories.value = false;
  }
});

// Isi form saat edit
watch(
  () => props.initial,
  (val) => {
    form.value = {
      title: val.title ?? "",
      mentor: val.mentor ?? "",
      schedule: val.schedule ?? "",
      content: val.content ?? "",
      category_id: val.category_id ?? "",
      image: null,
    };
    previewUrl.value = val.image_url ?? "";
  },
  { immediate: true },
);

function triggerFileInput() {
  fileInputRef.value?.click();
}

function onFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;

  if (file.size > 2 * 1024 * 1024) {
    errors.value.image = "Ukuran gambar maksimal 2MB";
    return;
  }

  const allowed = ["image/jpeg", "image/png", "image/webp"];
  if (!allowed.includes(file.type)) {
    errors.value.image = "Format harus JPG, PNG, atau WEBP";
    return;
  }

  errors.value.image = "";
  form.value.image = file;
  previewUrl.value = URL.createObjectURL(file);
}

function removeImage() {
  form.value.image = null;
  previewUrl.value = props.initial?.image_url ?? "";
  if (fileInputRef.value) fileInputRef.value.value = "";
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function validate() {
  const e = {};
  if (!form.value.title.trim()) e.title = "Judul wajib diisi";
  if (!form.value.category_id) e.category_id = "Kategori wajib dipilih";
  if (!form.value.mentor.trim()) e.mentor = "Mentor wajib diisi";
  if (!form.value.schedule) e.schedule = "Jadwal wajib diisi";
  if (!props.isEdit && !form.value.image) e.image = "Gambar wajib diupload";
  errors.value = e;
  return Object.keys(e).length === 0;
}

function handleSave() {
  if (!validate()) return;
  emit("save", { ...form.value });
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 20px;
}

.modal {
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 16px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #1e293b;
}

.modal-header h3 {
  color: white;
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

.modal-close {
  background: transparent;
  border: none;
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s;
}

.modal-close:hover {
  color: white;
  background: #1e293b;
}

.modal-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ── Upload gambar ── */
.image-preview {
  width: 100%;
  height: 180px;
  background: #1e293b;
  border: 2px dashed #334155;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: border-color 0.2s;
}

.image-preview:hover {
  border-color: #6c63ff;
}
.image-preview.has-image {
  border-style: solid;
  border-color: #334155;
}

.preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #475569;
  text-align: center;
}

.preview-placeholder span {
  font-size: 13px;
}
.preview-hint {
  font-size: 11px !important;
  color: #334155;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.preview-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: white;
  font-size: 13px;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.2s;
}

.image-preview:hover .preview-overlay {
  opacity: 1;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #22c55e;
  font-size: 12px;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 8px;
  padding: 7px 12px;
}

.remove-image {
  margin-left: auto;
  background: transparent;
  border: none;
  color: #f87171;
  font-size: 12px;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
}

.remove-image:hover {
  color: #ef4444;
}

/* ── Form fields ── */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 14px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  resize: vertical;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.12);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #475569;
}

/* ── Select kategori ── */
.select-wrapper {
  position: relative;
}

.select-wrapper select {
  width: 100%;
  appearance: none;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 40px 10px 14px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.select-wrapper select:focus {
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.12);
}

/* Warna placeholder option */
.select-wrapper select option[value=""] {
  color: #475569;
}

/* Warna option di dropdown */
.select-wrapper select option {
  background: #1e293b;
  color: #e2e8f0;
}

.select-wrapper select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.select-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #475569;
  pointer-events: none;
}

.form-error {
  color: #f87171;
  font-size: 12px;
}

/* ── Footer ── */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 24px;
  border-top: 1px solid #1e293b;
}

.btn-cancel {
  background: #1e293b;
  color: #94a3b8;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 9px 20px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #334155;
  color: #e2e8f0;
}

.btn-save {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #6c63ff;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 9px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-save:hover:not(:disabled) {
  background: #5b52e0;
}
.btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner-sm {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
