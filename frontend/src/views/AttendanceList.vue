<template>
  <div>
    <!-- Breadcrumb Header -->
    <div class="breadcrumb-header">
      <h4><i class="bi bi-table me-2 text-muted"></i>Daftar Absensi Karyawan</h4>
      <ol class="bs-breadcrumb">
        <li>Home</li>
        <li>Absensi</li>
        <li>Daftar</li>
      </ol>
    </div>

    <!-- Alerts -->
    <div v-if="errorMessage" class="alert alert-danger alert-dismissible mb-3">
      <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ errorMessage }}
      <button type="button" class="btn-close" @click="errorMessage = ''"></button>
    </div>
    <div v-if="successMessage" class="alert alert-success alert-dismissible mb-3">
      <i class="bi bi-check-circle-fill me-2"></i>{{ successMessage }}
      <button type="button" class="btn-close" @click="successMessage = ''"></button>
    </div>

    <!-- Main Card -->
    <div class="card">
      <div class="card-header" style="flex-wrap:wrap; gap:8px; display:flex; align-items:center; justify-content:space-between;">
        <span><i class="bi bi-list-check me-2"></i>Data Absensi</span>
        <!-- Search bar -->
        <div class="d-flex gap-2" style="flex:1; min-width:180px; max-width:340px;">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control form-control-sm"
            placeholder="Cari nama / username..."
            @keyup.enter="searchAttendance"
          />
          <button class="btn btn-primary btn-sm" @click="searchAttendance">
            <i class="bi bi-search"></i>
          </button>
          <button v-if="searchQuery" class="btn btn-outline-secondary btn-sm" @click="clearSearch">
            <i class="bi bi-x"></i>
          </button>
        </div>
      </div>

      <div class="card-body p-0">
        <!-- Loading -->
        <div v-if="isLoading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
          <div class="mt-2 text-muted small">Memuat data...</div>
        </div>

        <!-- Table -->
        <div v-else class="table-responsive">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th style="width:45px">#</th>
                <th @click="sortBy('u.nama')" :class="{ 'sort-active': currentSort === 'u.nama' }">
                  Nama <span class="sort-icon"><i class="bi" :class="currentSort === 'u.nama' ? 'bi-sort-down' : 'bi-sort'"></i></span>
                </th>
                <th>Username</th>
                <th>Alamat</th>
                <th>Jenis Kelamin</th>
                <th @click="sortBy('a.tanggal_absen')" :class="{ 'sort-active': currentSort === 'a.tanggal_absen' }">
                  Tanggal Absen <span class="sort-icon"><i class="bi" :class="currentSort === 'a.tanggal_absen' ? 'bi-sort-down' : 'bi-sort'"></i></span>
                </th>
                <th @click="sortBy('a.jam_masuk')" :class="{ 'sort-active': currentSort === 'a.jam_masuk' }">
                  Jam Masuk <span class="sort-icon"><i class="bi" :class="currentSort === 'a.jam_masuk' ? 'bi-sort-down' : 'bi-sort'"></i></span>
                </th>
                <th>Jam Keluar</th>
                <th style="width:120px">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in attendanceList" :key="item.id">
                <td class="text-muted">{{ (pagination.page - 1) * pagination.limit + index + 1 }}</td>
                <td><strong>{{ item.nama }}</strong></td>
                <td><span class="text-muted">{{ item.username }}</span></td>
                <td style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap" :title="item.alamat">{{ item.alamat || '-' }}</td>
                <td>
                  <span class="badge-gender" :class="item.jenis_kelamin === 'Laki-laki' ? 'badge-laki' : 'badge-perempuan'">
                    <i class="bi" :class="item.jenis_kelamin === 'Laki-laki' ? 'bi-gender-male' : 'bi-gender-female'"></i>
                    {{ item.jenis_kelamin }}
                  </span>
                </td>
                <td>{{ formatDate(item.tanggal_absen) }}</td>
                <td>{{ item.jam_masuk }}</td>
                <td>{{ item.jam_keluar }}</td>
                <td>
                  <button @click="openEditModal(item)" class="btn btn-warning btn-sm me-1" title="Edit">
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button @click="confirmDelete(item.id)" class="btn btn-danger btn-sm" title="Hapus">
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
              <tr v-if="attendanceList.length === 0">
                <td colspan="9" class="text-center py-4 text-muted">
                  <i class="bi bi-inbox fs-4 d-block mb-2"></i>
                  Tidak ada data absensi
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div v-if="pagination.total > 0" class="d-flex align-items-center justify-content-between px-3 py-2 border-top" style="background:#f8f9fa">
          <small class="text-muted">
            Menampilkan <strong>{{ (pagination.page - 1) * pagination.limit + 1 }}–{{ Math.min(pagination.page * pagination.limit, pagination.total) }}</strong>
            dari <strong>{{ pagination.total }}</strong> data
          </small>
          <nav>
            <ul class="pagination pagination-sm mb-0">
              <li class="page-item" :class="{ disabled: pagination.page === 1 }">
                <button class="page-link" @click="goToPage(pagination.page - 1)">
                  <i class="bi bi-chevron-left"></i>
                </button>
              </li>
              <li
                v-for="page in visiblePages"
                :key="page"
                class="page-item"
                :class="{ active: pagination.page === page }"
              >
                <button class="page-link" @click="goToPage(page)">{{ page }}</button>
              </li>
              <li class="page-item" :class="{ disabled: pagination.page === pagination.pages }">
                <button class="page-link" @click="goToPage(pagination.page + 1)">
                  <i class="bi bi-chevron-right"></i>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- ===== EDIT MODAL ===== -->
    <div v-if="showEditModal" class="modal-overlay" @click.self="closeEditModal">
      <div class="modal-dialog-custom">
        <div class="modal-header-custom">
          <h5><i class="bi bi-pencil-square me-2"></i>Edit Data Absensi</h5>
          <button class="modal-close-btn" @click="closeEditModal">×</button>
        </div>
        <div class="modal-body-custom">
          <form @submit.prevent="submitEdit">
            <!-- Informasi Karyawan -->
            <div class="section-divider">Data Karyawan</div>

            <div class="mb-3">
              <label class="form-label">Nama Lengkap <span class="text-danger">*</span></label>
              <input v-model="editForm.nama" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Alamat</label>
              <textarea v-model="editForm.alamat" class="form-control" rows="2"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">Jenis Kelamin</label>
              <select v-model="editForm.jenis_kelamin" class="form-select">
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <div class="mb-4">
              <label class="form-label">
                Password Baru
                <small class="text-muted fw-normal">(kosongkan jika tidak ingin mengubah)</small>
              </label>
              <input v-model="editForm.password" type="password" class="form-control" placeholder="Isi password baru..." autocomplete="new-password" />
            </div>

            <!-- Informasi Absensi -->
            <div class="section-divider">Data Absensi</div>

            <div class="mb-3">
              <label class="form-label">Tanggal Absen <span class="text-danger">*</span></label>
              <input v-model="editForm.tanggal_absen" type="date" class="form-control" required />
            </div>
            <div class="row">
              <div class="col-6 mb-3">
                <label class="form-label">Jam Masuk <span class="text-danger">*</span></label>
                <input v-model="editForm.jam_masuk" type="time" class="form-control" required />
              </div>
              <div class="col-6 mb-3">
                <label class="form-label">Jam Keluar <span class="text-danger">*</span></label>
                <input v-model="editForm.jam_keluar" type="time" class="form-control" required />
              </div>
            </div>

            <div class="modal-footer-custom px-0 pb-0">
              <button type="button" class="btn btn-secondary" @click="closeEditModal">
                <i class="bi bi-x-circle me-1"></i>Batal
              </button>
              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                <span v-if="!isSubmitting"><i class="bi bi-save me-1"></i>Simpan Perubahan</span>
                <span v-else><span class="spinner-border spinner-border-sm me-1"></span>Menyimpan...</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const authStore = useAuthStore()

const attendanceList = ref([])
const isLoading = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const searchQuery = ref('')
const currentSort = ref('a.tanggal_absen')

const pagination = ref({ page: 1, limit: 10, total: 0, pages: 0 })

const showEditModal = ref(false)
const editForm = ref({
  id: null,
  tanggal_absen: '',
  jam_masuk: '',
  jam_keluar: '',
  nama: '',
  alamat: '',
  jenis_kelamin: 'Laki-laki',
  password: ''
})

// Compute visible page numbers (max 5 at a time)
const visiblePages = computed(() => {
  const total = pagination.value.pages
  const current = pagination.value.page
  const pages = []
  const start = Math.max(1, current - 2)
  const end = Math.min(total, start + 4)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

onMounted(fetchAttendance)

async function fetchAttendance() {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const res = await api.get('/attendance', {
      params: {
        page: pagination.value.page,
        limit: pagination.value.limit,
        sort: currentSort.value,
        search: searchQuery.value
      }
    })
    attendanceList.value = res.data.data
    pagination.value = res.data.pagination
  } catch (e) {
    errorMessage.value = e.response?.data?.message || 'Gagal mengambil data absensi'
  } finally {
    isLoading.value = false
  }
}

function searchAttendance() {
  pagination.value.page = 1
  fetchAttendance()
}

function clearSearch() {
  searchQuery.value = ''
  pagination.value.page = 1
  fetchAttendance()
}

function sortBy(column) {
  currentSort.value = column
  pagination.value.page = 1
  fetchAttendance()
}

function goToPage(page) {
  if (page >= 1 && page <= pagination.value.pages) {
    pagination.value.page = page
    fetchAttendance()
  }
}

function openEditModal(item) {
  const formattedDate = item.tanggal_absen
    ? new Date(item.tanggal_absen).toISOString().split('T')[0]
    : ''
  editForm.value = {
    id: item.id,
    tanggal_absen: formattedDate,
    jam_masuk: item.jam_masuk,
    jam_keluar: item.jam_keluar,
    nama: item.nama,
    alamat: item.alamat || '',
    jenis_kelamin: item.jenis_kelamin || 'Laki-laki',
    password: ''
  }
  showEditModal.value = true
}

function closeEditModal() {
  showEditModal.value = false
}

async function submitEdit() {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''
  try {
    const payload = {
      tanggal_absen: editForm.value.tanggal_absen,
      jam_masuk: editForm.value.jam_masuk,
      jam_keluar: editForm.value.jam_keluar,
      nama: editForm.value.nama,
      alamat: editForm.value.alamat,
      jenis_kelamin: editForm.value.jenis_kelamin
    }
    if (editForm.value.password && editForm.value.password.trim() !== '') {
      payload.password = editForm.value.password
    }
    await api.put(`/attendance/${editForm.value.id}`, payload)
    successMessage.value = 'Data absensi berhasil diperbarui!'
    closeEditModal()
    fetchAttendance()
  } catch (e) {
    errorMessage.value = e.response?.data?.message || 'Gagal memperbarui data absensi'
  } finally {
    isSubmitting.value = false
  }
}

async function confirmDelete(id) {
  if (confirm('Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.')) {
    try {
      await api.delete(`/attendance/${id}`)
      successMessage.value = 'Data absensi berhasil dihapus!'
      if (attendanceList.value.length === 1 && pagination.value.page > 1) {
        pagination.value.page--
      }
      fetchAttendance()
    } catch (e) {
      errorMessage.value = e.response?.data?.message || 'Gagal menghapus data absensi'
    }
  }
}

function formatDate(date) {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric'
  })
}
</script>
