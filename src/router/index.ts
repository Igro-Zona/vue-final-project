import AuthLayout from "@/layouts/AuthLayout.vue";
import AuthView from "@/views/AuthView.vue";
import { useAuthStore } from "@/stores/authStore";
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
	{
		path: "/",
		redirect: "/auth",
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
	{
		path: "/home",
		component: () => import("@/layouts/HomeLayout.vue"),
		children: [
			{
				path: "",
				name: "Home",
				component: () => import("@/views/HomeView.vue"),
			},
			{
				path: "help",
				name: "Help",
				component: () => import("@/views/HelpView.vue"),
			},
			{
				path: "request/:id",
				name: "Request",
				component: () => import("@/views/RequestView.vue"),
			},
		],
		meta: {
			auth: true,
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
	if (to.name === "Auth" && authStore.isAuthenticated) {
		return { path: "/home" };
	}
	if (requireAuth && !authStore.isAuthenticated) {
		return { path: "/auth", query: { message: "auth" } };
	}
});

export default router;
