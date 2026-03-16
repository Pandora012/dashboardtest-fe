<template>
  <div class="seminar-card">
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
      <p class="seminar-content">{{ seminar.content }}</p>
      <div class="card-actions">
        <button class="btn-daftar" @click="$router.push('/seminar/' + seminar.id)">Detail Seminar</button>
        <button class="btn-edit" @click="$emit('edit', seminar)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button class="btn-delete" @click="$emit('delete', seminar)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  seminar: { type: Object, required: true },
  highlight: { type: Function, required: true },
  formatDate: { type: Function, required: true },
});

defineEmits(["edit", "delete"]);

function onImageError(e) {
  e.target.style.display = "none";
  e.target.parentElement.classList.add("no-image");
}
</script>

<style scoped>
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
  height: 180px;
  background: #1e293b;
  overflow: hidden;
}
.seminar-image-wrapper.no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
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
  padding: 18px;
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
  margin-bottom: 10px;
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
.seminar-content {
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.5;
  margin: 0 0 14px;
  flex: 1;
}
.card-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}
.btn-daftar {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1e293b;
  color: #a78bfa;
  border: 1px solid rgba(108, 99, 255, 0.25);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-daftar:hover {
  background: rgba(108, 99, 255, 0.15);
  border-color: rgba(108, 99, 255, 0.5);
  color: #c4b5fd;
}
.btn-edit {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.25);
  border-radius: 8px;
  padding: 8px 10px;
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
  justify-content: center;
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-delete:hover {
  background: rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.5);
}
:deep(.highlight) {
  background: rgba(108, 99, 255, 0.25);
  color: #c4b5fd;
  border-radius: 3px;
  padding: 0 2px;
  font-weight: 600;
}
</style>
