// ================================================
// FILE: src/composables/useRank.js
// FUNGSI: Helper function untuk warna badge rank
//         di tabel nilai peserta
// ================================================

export function useRank() {
  // Kembalikan class CSS berdasarkan nomor rank
  function rankClass(rank) {
    if (rank === 1) return 'rank-1'   // emas
    if (rank === 2) return 'rank-2'   // perak
    if (rank === 3) return 'rank-3'   // perunggu
    return 'rank-other'               // default
  }

  return { rankClass }
}
