import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { public: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { public: true },
  },
  {
    path: '/absensi',
    name: 'AttendanceList',
    component: () => import('../views/AttendanceList.vue'),
    meta: { requiresRole: 'admin' },
  },
  {
    path: '/absensi/form',
    name: 'AttendanceForm',
    component: () => import('../views/AttendanceForm.vue'),
    meta: { requiresRole: 'employee' },
  },
  // Catch-all → smart redirect
  {
    path: '/:pathMatch(.*)*',
    redirect: () => {
      const auth = useAuthStore()
      if (!auth.isAuthenticated) return '/login'
      return auth.isAdmin ? '/absensi' : '/absensi/form'
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()

  // Redirect authenticated users away from public pages
  if (to.meta.public && auth.isAuthenticated) {
    return next(auth.isAdmin ? '/absensi' : '/absensi/form')
  }

  // Protect role-gated routes
  if (to.meta.requiresRole) {
    if (!auth.isAuthenticated) return next('/login')
    if (auth.user?.role !== to.meta.requiresRole) {
      return next(auth.isAdmin ? '/absensi' : '/absensi/form')
    }
  }

  next()
})

export default router
