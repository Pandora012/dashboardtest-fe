<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="title">LMS Login</h1>
      <p class="subtitle">Masuk ke dashboard pembelajaran</p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="Masukkan email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="Masukkan password" required />
        </div>

        <button class="login-btn">Login</button>

        <div class="register-link">
          Belum punya akun?
          <router-link to="/register">Register</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { login } from "../services/auth";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");

async function handleLogin() {
  try {
    const res = await login(email.value, password.value);

    // simpan token
    localStorage.setItem("token", res.access_token);

    // simpan role
    localStorage.setItem("role", res.user.role);

    router.push("/dashboard");
  } catch (error) {
    console.log(error);
    alert("Login gagal");
  }
}
</script>

<style scoped>
.login-page {
  position: fixed;
  top: 0;
  left: 0;

  width: 100vw;
  height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  background: #020817; /* full background */
}

.login-card {
  width: 360px;
  padding: 40px;

  background: #111827;
  border-radius: 12px;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.title {
  color: white;
  text-align: center;
  margin-bottom: 10px;
}

.subtitle {
  text-align: center;
  color: #aaa;
  margin-bottom: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

label {
  color: #ccc;
  margin-bottom: 6px;
  font-size: 14px;
}

input {
  padding: 10px;
  border-radius: 6px;
  border: none;

  background: #0d1117;
  color: white;
}

input:focus {
  outline: 2px solid var(--accent);
}

.login-btn {
  width: 100%;
  padding: 12px;

  border: none;
  border-radius: 8px;

  background: var(--accent);
  color: white;

  font-weight: bold;
  cursor: pointer;

  transition: 0.2s;
}

.login-btn:hover {
  background: #7a72ff;
}
.register-link {
  margin-top: 20px;
  text-align: center;
  color: #aaa;
  font-size: 14px;
}

.register-link a {
  color: var(--accent);
  font-weight: bold;
  text-decoration: none;
  margin-left: 5px;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>
