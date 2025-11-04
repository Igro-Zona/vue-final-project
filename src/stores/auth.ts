import { error } from "@/utils/error";
import axios from "axios";
import { defineStore } from "pinia";
import { useErrorsStore } from "./errors";

type AuthState = {
	token: string | null;
};

export const useAuthStore = defineStore("auth", {
	state: (): AuthState => ({ token: localStorage.getItem("jwt-token") }),
	getters: {
		getToken: (state) => state.token,
		isAuthenticated: (state) => !!state.token,
	},
	actions: {
		setToken(token: string) {
			this.token = token;
			localStorage.setItem("jwt-token", token);
		},
		logout() {
			this.token = null;
			localStorage.removeItem("jwt-token");
		},
		async login(payload: any) {
			const errorsStore = useErrorsStore();
			try {
				const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${import.meta.env.VITE_APP_API_KEY}`;
				const { data } = await axios.post(url, { ...payload, returnSecureToken: true });
				this.setToken(data.idToken);
				errorsStore.clearMessage();
			} catch (e: any) {
				errorsStore.setMessage({ value: error(e.response.data.error.message), type: "danger" }, 5000);
				throw new Error();
			}
		},
	},
});
