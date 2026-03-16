<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h3>{{ isEdit ? "Edit Kategori" : "Tambah Kategori" }}</h3>
        <button class="modal-close" @click="$emit('close')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div class="modal-body">
        <div class="form-group">
          <label>Nama Kategori</label>
          <input v-model="form.name" type="text" placeholder="Masukkan nama kategori" />
          <span v-if="errors.name" class="form-error">{{ errors.name }}</span>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-cancel" @click="$emit('close')">Batal</button>
        <button class="btn-save" :disabled="saving" @click="handleSave">
          <div v-if="saving" class="spinner-sm"></div>
          {{ saving ? "Menyimpan..." : isEdit ? "Simpan" : "Tambah" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  isEdit: { type: Boolean, default: false },
  initial: { type: Object, default: () => ({}) },
  saving: { type: Boolean, default: false },
});

const emit = defineEmits(["close", "save"]);
const errors = ref({});
const form = ref({ name: "" });

watch(
  () => props.initial,
  (val) => {
    form.value = { name: val.name ?? "" };
  },
  { immediate: true },
);

function validate() {
  const e = {};
  if (!form.value.name.trim()) e.name = "Nama kategori wajib diisi";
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
  max-width: 400px;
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
}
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
.form-group input {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 10px 14px;
  color: #e2e8f0;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}
.form-group input:focus {
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.12);
}
.form-group input::placeholder {
  color: #475569;
}
.form-error {
  color: #f87171;
  font-size: 12px;
}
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
