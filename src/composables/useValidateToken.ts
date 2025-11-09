import { useAuthStore } from "@/stores/authStore";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
	exp: number;
	iat: number;
	[key: string]: unknown;
}

let timer: number | null = null;

export function useValidateToken() {
	const authStore = useAuthStore();
	if (!authStore.token) {
		authStore.logout();
		return;
	}

	try {
		const decoded = jwtDecode<JwtPayload>(authStore.token);
		const now = Date.now() / 1000;

		if (decoded.exp > now) {
			authStore.isAuthenticated = true;
			if (timer) clearTimeout(timer);
			const msLeft = decoded.exp * 1000 - Date.now();
			timer = window.setTimeout(() => {
				useValidateToken();
			}, msLeft);
		} else {
			authStore.logout();
		}
	} catch {
		authStore.logout();
	}
}
