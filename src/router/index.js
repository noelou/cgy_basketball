import { createRouter, createWebHistory } from 'vue-router';
import { useSessionStore } from '@/stores/session.js'

const routes = [
	{
		path: '/login',
		component: () => import("@/layouts/AuthLayout.vue"),
		children: [
      { path: "", component: () => import("@/pages/LoginForm.vue") }
    ]
	},
	{
		path: "/",
		component: () => import("@/layouts/MainLayout.vue"),
		children: [
      { path: "", component: () => import("@/pages/HomePage.vue") },
      { path: "players", component: () => import("@/pages/PlayersListPage.vue") },
      { path: "players/new", component: () => import("@/pages/NewPlayerForm.vue") },
      { path: "players/:id/delete", props: true, component: () => import("@/pages/DeleteConfirmationPage.vue") }
    ]
	}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

let isLoadingSession = false;

router.beforeEach(async (to, from, next) => {
	const sessionStore = useSessionStore();
	console.log(to)

	if (sessionStore.session === null && !isLoadingSession) {
		isLoadingSession = true;
		try {
			await sessionStore.loadSession()
		} catch (error) {
			console.log('Session load failed:', error);
			await sessionStore.logout()
		} finally {
			isLoadingSession = false
		}
	}

	const isLoggedIn = !!sessionStore.user

  if (!isLoggedIn && to.path !== '/login') {
    // ⛔ Not logged in → force to login
    return next('/login')
  } else if (isLoggedIn && to.path === '/login') {
    // ✅ Already logged in → prevent going back to login
    return next('/')
  } else next()

})

export default router;