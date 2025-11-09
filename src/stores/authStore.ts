import type { Schema } from "@/composables/useLoginForm";
import { defineStore } from "pinia";
import axios from "axios";
import { error } from "@/utils/error";
import { useErrorStore } from "./errorStore";

type AuthState = {
	token: string | null;
	isAuthenticated: boolean;
};

export const useAuthStore = defineStore("auth", {
	state: (): AuthState => ({
		token: localStorage.getItem("jwt-token") || null,
		isAuthenticated: false,
	}),
	actions: {
		logout() {
			this.token = null;
			this.isAuthenticated = false;
			localStorage.removeItem("jwt-token");
		},

		async login(payload: Schema) {
			try {
				const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${import.meta.env.VITE_APP_API_KEY}`;
				const { data } = await axios.post(url, { ...payload, returnSecureToken: true });
				this.token = data.idToken;
				localStorage.setItem("jwt-token", data.idToken);
				this.isAuthenticated = true;
			} catch (e: unknown) {
				const errorStore = useErrorStore();
				if (axios.isAxiosError(e)) {
					errorStore.setError({
						title: "Ошибка!",
						description: error(e.response?.data?.error?.message ?? "Неизвестная ошибка"),
						color: "error",
						progress: true,
					});
					throw new Error("Ошибка: " + error(e.response?.data?.error?.message ?? "Неизвестная ошибка"));
				} else {
					errorStore.setError({
						title: "Ошибка!",
						description: String(e),
						color: "error",
						progress: true,
					});
					throw new Error("Ошибка: " + String(e));
				}
			}
		},
	},
});
