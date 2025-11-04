import { useAuthStore } from "@/stores/auth";
import HomeView from "@/views/HomeView.vue";
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
	{
		path: "/",
		name: "Home",
		component: HomeView,
		meta: {
			layout: "main",
			auth: true,
		},
	},
	{
		path: "/help",
		name: "Help",
		component: () => import("../views/HelpView.vue"),
		meta: {
			layout: "main",
			auth: true,
		},
	},
	{
		path: "/request/:id",
		name: "Request",
		component: () => import("../views/RequestView.vue"),
		meta: {
			layout: "main",
			auth: true,
		},
	},
	{
		path: "/auth",
		name: "Auth",
		component: () => import("../views/AuthView.vue"),
		meta: {
			layout: "auth",
			auth: false,
		},
	},
];

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	linkActiveClass: "active-link",
	linkExactActiveClass: "active-link",
	routes,
});

router.beforeEach((to, from, next) => {
	const authStore = useAuthStore();
	const requireAuth = to.meta.auth;

	if (requireAuth && authStore.isAuthenticated) {
		next();
	} else if (requireAuth && !authStore.isAuthenticated) {
		next("/auth?message=auth");
	} else {
		next();
	}
});

export default router;
