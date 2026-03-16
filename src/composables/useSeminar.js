import { ref, computed } from "vue";
import { getSeminars, createSeminar, updateSeminar, deleteSeminar } from "@/services/seminar";

export function useSeminar() {
  const seminars = ref([]);
  const loading = ref(true);
  const error = ref(null);
  const searchQuery = ref("");
  const isFocused = ref(false);

  // Pagination state
  const currentPage = ref(1);
  const lastPage = ref(1);
  const total = ref(0);
  const perPage = ref(10);

  const filteredSeminars = computed(() => {
    if (!searchQuery.value.trim()) return seminars.value;
    const q = searchQuery.value.toLowerCase().trim();
    return seminars.value.filter((s) => s.title?.toLowerCase().includes(q) || s.mentor?.toLowerCase().includes(q) || s.content?.toLowerCase().includes(q));
  });

  function highlight(text) {
    if (!searchQuery.value.trim() || !text) return text;
    const escaped = searchQuery.value.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return text.replace(new RegExp(`(${escaped})`, "gi"), '<mark class="highlight">$1</mark>');
  }

  function formatDate(dateStr) {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  async function loadSeminars(page = 1) {
    loading.value = true;
    error.value = null;
    try {
      const res = await getSeminars(page);
      seminars.value = res.data.data;
      currentPage.value = res.data.current_page;
      lastPage.value = res.data.last_page;
      total.value = res.data.total;
      perPage.value = res.data.per_page;
    } catch (err) {
      error.value = err.message || "Gagal memuat data seminar";
    } finally {
      loading.value = false;
    }
  }

  async function goToPage(page) {
    if (page < 1 || page > lastPage.value) return;
    await loadSeminars(page);
  }

  async function saveSeminar(isEdit, editId, form) {
    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("mentor", form.mentor);
    fd.append("schedule", form.schedule);
    fd.append("content", form.content ?? "");
    fd.append("category_id", form.category_id);
    if (form.image instanceof File) {
      fd.append("image", form.image);
    }
    if (isEdit) {
      await updateSeminar(editId, fd);
    } else {
      await createSeminar(fd);
    }
    await loadSeminars(currentPage.value);
  }

  async function doDelete(id) {
    await deleteSeminar(id);
    // Kalau halaman sekarang jadi kosong setelah hapus, kembali ke halaman sebelumnya
    const newPage = seminars.value.length === 1 && currentPage.value > 1 ? currentPage.value - 1 : currentPage.value;
    await loadSeminars(newPage);
  }

  return {
    seminars,
    loading,
    error,
    searchQuery,
    isFocused,
    filteredSeminars,
    currentPage,
    lastPage,
    total,
    perPage,
    highlight,
    formatDate,
    loadSeminars,
    goToPage,
    saveSeminar,
    doDelete,
  };
}
