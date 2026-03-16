import { ref } from "vue";
import { getCategories, createCategory, updateCategory, deleteCategory } from "@/services/category";

export function useCategory() {
  const categories = ref([]);
  const loading = ref(true);
  const error = ref(null);

  async function loadCategories() {
    loading.value = true;
    error.value = null;
    try {
      const res = await getCategories();
      categories.value = res;
    } catch (err) {
      error.value = err.message || "Gagal memuat kategori";
    } finally {
      loading.value = false;
    }
  }

  async function saveCategory(isEdit, editId, form) {
    if (isEdit) {
      await updateCategory(editId, form);
    } else {
      await createCategory(form);
    }
    await loadCategories();
  }

  async function doDelete(id) {
    await deleteCategory(id);
    await loadCategories();
  }

  return { categories, loading, error, loadCategories, saveCategory, doDelete };
}
