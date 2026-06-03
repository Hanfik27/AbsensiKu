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
          <h2>Daftar Akun Karyawan</h2>
          <p>Buat akun baru untuk mengakses absensi</p>
        </div>

        <div class="auth-card-body">
          <div v-if="errorMessage" class="alert alert-danger mb-3">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMessage }}
          </div>
          <div v-if="successMessage" class="alert alert-success mb-3">
            <i class="bi bi-check-circle-fill me-2"></i>{{ successMessage }}
            <router-link to="/login" class="ms-2 alert-link">Login sekarang</router-link>
          </div>

          <form v-if="!successMessage" @submit.prevent="handleRegister">
            <!-- Data Pribadi -->
            <div class="section-divider mb-3">Data Pribadi</div>

            <div class="mb-3">
              <label class="form-label">Nama Lengkap <span class="text-danger">*</span></label>
              <div class="auth-input-group">
                <i class="bi bi-person input-icon"></i>
                <input v-model="form.nama" type="text" class="form-control" placeholder="Nama lengkap" required />
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Alamat</label>
              <textarea v-model="form.alamat" class="form-control" rows="2" placeholder="Alamat lengkap"></textarea>
            </div>

            <div class="mb-4">
              <label class="form-label">Jenis Kelamin</label>
              <select v-model="form.jenis_kelamin" class="form-select">
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <!-- Akun -->
            <div class="section-divider mb-3">Informasi Akun</div>

            <div class="mb-3">
              <label class="form-label">Username <span class="text-danger">*</span></label>
              <div class="auth-input-group">
                <i class="bi bi-at input-icon"></i>
                <input v-model="form.username" type="text" class="form-control" placeholder="Pilih username" required autocomplete="username" />
              </div>
            </div>

            <div class="mb-4">
              <label class="form-label">Password <span class="text-danger">*</span></label>
              <div class="auth-input-group">
                <i class="bi bi-lock input-icon"></i>
                <input v-model="form.password" type="password" class="form-control" placeholder="Buat password" required autocomplete="new-password" />
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-100 py-2" :disabled="isLoading">
              <span v-if="!isLoading"><i class="bi bi-person-plus me-2"></i>Daftar Sekarang</span>
              <span v-else><span class="spinner-border spinner-border-sm me-2"></span>Mendaftar...</span>
            </button>
          </form>
        </div>

        <div class="auth-card-footer">
          Sudah punya akun? <router-link to="/login">Login di sini</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const form = ref({
  nama: '',
  alamat: '',
  jenis_kelamin: 'Laki-laki',
  username: '',
  password: ''
})

const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  isLoading.value = true
  try {
    await authStore.register({
      nama: form.value.nama,
      alamat: form.value.alamat,
      jenis_kelamin: form.value.jenis_kelamin,
      username: form.value.username,
      password: form.value.password
    })
    successMessage.value = 'Pendaftaran berhasil!'
  } catch (error) {
    errorMessage.value = error.message || 'Pendaftaran gagal. Silahkan coba lagi.'
  } finally {
    isLoading.value = false
  }
}
</script>
