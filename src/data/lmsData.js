// ================================================
// FILE: src/data/lmsData.js
// FUNGSI: Menyimpan semua data statis / dummy data
// ================================================

// MENU SIDEBAR
export const navItems = [
  {
    name: "dashboard",
    label: "Dashboard",
    role: ["admin", "user"],
    icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  },

  {
    name: "seminar",
    label: "Seminar",
    role: ["admin"],
    icon: '<path d="M3 4h18v4H3z"/><path d="M5 8v12h14V8"/><path d="M9 12h6"/>',
  },
  {
    name: "category",
    label: "Kategori",
    icon: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    role: ["admin"],
  },
];
