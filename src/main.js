// ================================================
// FILE: src/main.js
// FUNGSI: Entry point aplikasi Vue
//         Import CSS global dan mount app
// ================================================

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// Import semua CSS global (urutan penting!)
import "./assets/css/variables.css"; // 1. CSS variables & reset
import "./assets/css/sidebar.css"; // 2. Sidebar kiri
import "./assets/css/topbar.css"; // 3. Topbar
import "./assets/css/dashboard.css"; // 4. Konten utama
import "./assets/css/rightsidebar.css"; // 5. Sidebar kanan

// Mount aplikasi ke element #app di index.html
createApp(App).use(router).mount("#app");
