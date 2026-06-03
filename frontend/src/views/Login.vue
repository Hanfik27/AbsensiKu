<template>
  <div class="auth-page">
    <div class="auth-card-wrapper">
      <!-- Logo -->
      <div class="auth-logo">
        <h1><i class="bi bi-person-check-fill me-2"></i>AbsensiKu</h1>
        <p>Sistem Manajemen Absensi Karyawan</p>
      </div>

      <!-- Card -->
      <div class="auth-card">
        <div class="auth-card-header">
          <h2>Login</h2>
          <p>Masuk ke akun Anda</p>
        </div>

        <div class="auth-card-body">
          <div v-if="errorMessage" class="alert alert-danger mb-3">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMessage }}
          </div>

          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label">Username</label>
              <div class="auth-input-group">
                <i class="bi bi-person input-icon"></i>
                <input
                  v-model="form.username"
                  type="text"
                  class="form-control"
                  placeholder="Masukkan username"
                  required
                  autocomplete="username"
                />
              </div>
            </div>

            <div class="mb-4">
              <label class="form-label">Password</label>
              <div class="auth-input-group">
                <i class="bi bi-lock input-icon"></i>
                <input
                  v-model="form.password"
                  type="password"
                  class="form-control"
                  placeholder="Masukkan password"
                  required
                  autocomplete="current-password"
                />
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-100 py-2" :disabled="isLoading">
              <span v-if="!isLoading">
                <i class="bi bi-box-arrow-in-right me-2"></i>Login
              </span>
              <span v-else>
                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                Memproses...
              </span>
            </button>
          </form>
        </div>

        <div class="auth-card-footer">
          Belum punya akun?
          <router-link to="/register">Daftar sebagai Karyawan</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({ username: '', password: '' })
const isLoading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true
  try {
    await authStore.login(form.value.username, form.value.password)
    if (authStore.isAdmin) {
      router.push('/absensi')
    } else {
      router.push('/absensi/form')
    }
  } catch (error) {
    errorMessage.value = error.message || 'Login gagal. Periksa username dan password Anda.'
  } finally {
    isLoading.value = false
  }
}
</script>
