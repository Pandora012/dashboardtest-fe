import { createRouter, createWebHistory } from "vue-router";

import Login from "../views/login.vue";
import Register from "../views/Register.vue";
import DashboardLayout from "../layouts/DashboardLayout.vue";
import Dashboard from "../views/Dashboard.vue";
import Seminar from "../views/Seminar.vue";
import Category from "../views/Category.vue";
import SeminarDetail from "../views/SeminarDetail.vue";

const routes = [
  // Default → redirect ke login
  {
    path: "/",
    redirect: "/login",
  },

  // Public routes (tidak butuh login)
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/register",
    name: "register",
    component: Register,
  },

  // Protected routes (semua butuh login)
  {
    path: "/",
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "dashboard",
        component: Dashboard,
        meta: { requiresAuth: true },
      },
      {
        path: "seminar",
        component: Seminar,
        meta: { requiresAuth: true },
      },
      {
        path: "seminar/:id",
        component: SeminarDetail,
        meta: { requiresAuth: true },
      },
      {
        path: "category",
        component: Category,
        meta: { requiresAuth: true },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    // Belum login → paksa ke login
    next("/login");
  } else if ((to.path === "/login" || to.path === "/register") && token) {
    // Sudah login, coba buka login/register → redirect ke dashboard
    next("/dashboard");
  } else {
    next();
  }
});

export default router;
