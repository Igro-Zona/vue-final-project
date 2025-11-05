import MainLayout from "@/layouts/MainLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import AuthView from "@/views/AuthView.vue";
import { useAuthStore } from "@/stores/auth";
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
	{
		path: "/",
		component: MainLayout,
		children: [
			{
				path: "",
				name: "Home",
				component: () => import("@/views/HomeView.vue"),
			},
			{
				path: "help",
				name: "Help",
				component: () => import("../views/HelpView.vue"),
			},
			{
				path: "request/:id",
				name: "Request",
				component: () => import("../views/RequestView.vue"),
			},
		],
		meta: {
			auth: true,
		},
	},
	{
		path: "/auth",
		component: AuthLayout,
		children: [
			{
				path: "",
				name: "Auth",
				component: AuthView,
			},
		],
		meta: {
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

router.beforeEach((to) => {
	const authStore = useAuthStore();
	const requireAuth = to.meta.auth;

	if (requireAuth && !authStore.isAuthenticated) {
		return { path: "/auth", query: { message: "auth" } };
	}
});

export default router;
