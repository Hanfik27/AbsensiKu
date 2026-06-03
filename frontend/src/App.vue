<template>
  <div id="app">
    <!-- ===== AUTHENTICATED LAYOUT ===== -->
    <template v-if="authStore.isAuthenticated">

      <!-- Header -->
      <header class="app-header">
        <!-- Brand (also acts as sidebar space on desktop) -->
        <a class="header-brand" href="#">
          <i class="bi bi-person-check-fill me-2"></i>
          <span>AbsensiKu</span>
        </a>

        <!-- Hamburger (only meaningful on mobile for admin, always show for toggle) -->
        <button
          v-if="authStore.isAdmin"
          class="hamburger-btn"
          @click="toggleSidebar"
          :title="sidebarOpen ? 'Tutup Menu' : 'Buka Menu'"
        >
          <i class="bi" :class="sidebarOpen && isMobile ? 'bi-x-lg' : 'bi-list'"></i>
        </button>

        <!-- Right Side -->
        <div class="header-right">
          <span class="header-user-info">
            <i class="bi bi-person-circle me-1"></i>
            <strong>{{ authStore.user?.nama }}</strong>
            <span class="text-muted ms-1 d-none d-sm-inline">
              ({{ authStore.user?.role === 'admin' ? 'Admin' : 'Karyawan' }})
            </span>
          </span>
          <button class="btn-logout" @click="handleLogout">
            <i class="bi bi-box-arrow-right"></i>
            <span class="d-none d-sm-inline">Logout</span>
          </button>
        </div>
      </header>

      <!-- Sidebar Overlay (mobile backdrop) -->
      <div
        v-if="authStore.isAdmin"
        class="sidebar-overlay"
        :class="{ active: sidebarOpen && isMobile }"
        @click="closeSidebar"
      ></div>

      <!-- Sidebar -->
      <nav
        v-if="authStore.isAdmin"
        class="sidebar"
        :class="{ 'sidebar-open': sidebarOpen }"
      >
        <p class="sidebar-header-label">Navigasi</p>
        <ul class="sidebar-nav">
          <li>
            <router-link to="/absensi" class="nav-link-sidebar" @click="onNavClick">
              <i class="bi bi-table"></i>
              <span>Daftar Absensi</span>
            </router-link>
          </li>
        </ul>
      </nav>

      <!-- Main Wrapper -->
      <div
        class="main-wrapper"
        :class="{ 'no-sidebar': !authStore.isAdmin }"
      >
        <div class="main-content">
          <router-view />
        </div>
      </div>

    </template>

    <!-- ===== AUTH PAGES (Login / Register) ===== -->
    <template v-else>
      <router-view />
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()
const router = useRouter()

// Track if we are on a mobile viewport
const isMobile = ref(window.innerWidth <= 768)

// Sidebar: open by default on desktop, closed on mobile
const sidebarOpen = ref(!isMobile.value)

function handleResize() {
  const mobile = window.innerWidth <= 768
  if (mobile !== isMobile.value) {
    isMobile.value = mobile
    // When switching to desktop, always open. When switching to mobile, close.
    sidebarOpen.value = !mobile
  }
}

onMounted(() => window.addEventListener('resize', handleResize))
onUnmounted(() => window.removeEventListener('resize', handleResize))

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value
}

function closeSidebar() {
  if (isMobile.value) sidebarOpen.value = false
}

// On mobile: close sidebar when a nav link is clicked
function onNavClick() {
  if (isMobile.value) sidebarOpen.value = false
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>
