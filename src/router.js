import { createRouter, createWebHistory } from 'vue-router'
import { authService } from './services/authService'
import { applyPageSeo, clearDynamicJsonLd } from './utils/seo'

const Home = () => import('./views/Home.vue')
const EventDetail = () => import('./views/EventDetail.vue')
const AdminDashboard = () => import('./views/AdminDashboard.vue')
const Login = () => import('./views/Login.vue')
const NewsDetail = () => import('./views/NewsDetail.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { layout: 'MainLayout' }
  },
  {
    path: '/event/:id',
    name: 'EventDetail',
    component: EventDetail,
    props: true,
    meta: { layout: 'MainLayout' }
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: NewsDetail,
    props: true,
    meta: { layout: 'MainLayout' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { layout: 'AdminLayout', noIndex: true, title: 'Admin Login | JTown Food & Entertainment Center' }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { layout: 'AdminLayout', requiresAuth: true, noIndex: true, title: 'Admin Dashboard | JTown Food & Entertainment Center' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation Guard
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  
  if (requiresAuth) {
    const session = await authService.getSession();
    if (!session) {
      next('/login');
    } else {
      next();
    }
  } else {
    next();
  }
});

router.afterEach((to) => {
  clearDynamicJsonLd();
  if (to.meta?.noIndex) {
    applyPageSeo({
      title: to.meta.title || 'Admin | JTown Food & Entertainment Center',
      path: to.path,
      robots: 'noindex, nofollow',
    });
  } else if (to.path === '/') {
    applyPageSeo({ path: '/' });
  }
});

export default router
