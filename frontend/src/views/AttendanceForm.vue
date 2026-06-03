<template>
  <div>
    <!-- Breadcrumb Header -->
    <div class="breadcrumb-header">
      <h4><i class="bi bi-calendar-check me-2 text-muted"></i>Input Absensi</h4>
      <ol class="bs-breadcrumb">
        <li>Home</li>
        <li>Absensi</li>
        <li>Form Input</li>
      </ol>
    </div>

    <div class="row justify-content-center">
      <div class="col-md-7">

        <!-- Profile Card -->
        <div class="card mb-4">
          <div class="card-header">
            <i class="bi bi-person-badge me-2"></i>Informasi Karyawan
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-sm-4 mb-3">
                <label class="form-label">Nama</label>
                <input :value="authStore.user?.nama" type="text" class="form-control" readonly />
              </div>
              <div class="col-sm-5 mb-3">
                <label class="form-label">Alamat</label>
                <input :value="authStore.user?.alamat" type="text" class="form-control" readonly />
              </div>
              <div class="col-sm-3 mb-3">
                <label class="form-label">Jenis Kelamin</label>
                <input :value="authStore.user?.jenis_kelamin" type="text" class="form-control" readonly />
              </div>
            </div>
          </div>
        </div>

        <!-- Attendance Form Card -->
        <div class="card">
          <div class="card-header">
            <i class="bi bi-clock-history me-2"></i>Catat Kehadiran Hari Ini
          </div>
          <div class="card-body">
            <div v-if="successMessage" class="alert alert-success mb-3">
              <i class="bi bi-check-circle-fill me-2"></i>{{ successMessage }}
            </div>
            <div v-if="errorMessage" class="alert alert-danger mb-3">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMessage }}
            </div>

            <form @submit.prevent="submitAttendance">
              <div class="mb-3">
                <label class="form-label">Tanggal Absen <span class="text-danger">*</span></label>
                <input v-model="form.tanggal_absen" type="date" class="form-control" required />
              </div>
              <div class="row">
                <div class="col-6 mb-3">
                  <label class="form-label">Jam Masuk <span class="text-danger">*</span></label>
                  <input v-model="form.jam_masuk" type="time" class="form-control" required />
                </div>
                <div class="col-6 mb-3">
                  <label class="form-label">Jam Keluar <span class="text-danger">*</span></label>
                  <input v-model="form.jam_keluar" type="time" class="form-control" required />
                </div>
              </div>

              <button type="submit" class="btn btn-primary w-100 py-2" :disabled="isLoading">
                <span v-if="!isLoading">
                  <i class="bi bi-send-check me-2"></i>Simpan Absensi
                </span>
                <span v-else>
                  <span class="spinner-border spinner-border-sm me-2"></span>Menyimpan...
                </span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const authStore = useAuthStore()

const form = ref({ tanggal_absen: '', jam_masuk: '', jam_keluar: '' })
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

onMounted(() => {
  form.value.tanggal_absen = new Date().toISOString().split('T')[0]
})

async function submitAttendance() {
  errorMessage.value = ''
  successMessage.value = ''
  isLoading.value = true
  try {
    await api.post('/attendance', {
      tanggal_absen: form.value.tanggal_absen,
      jam_masuk: form.value.jam_masuk,
      jam_keluar: form.value.jam_keluar
    })
    successMessage.value = 'Absensi berhasil disimpan!'
    form.value.jam_masuk = ''
    form.value.jam_keluar = ''
  } catch (e) {
    errorMessage.value = e.response?.data?.message || 'Gagal menyimpan absensi. Silahkan coba lagi.'
  } finally {
    isLoading.value = false
  }
}
</script>
