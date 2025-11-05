import { defineStore } from "pinia";
import { useErrorsStore } from "./errors";
import axios from "axios";
import { error } from "@/utils/error";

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

		async login(payload: any) {
			const errorsStore = useErrorsStore();
			try {
				const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${import.meta.env.VITE_APP_API_KEY}`;
				const { data } = await axios.post(url, { ...payload, returnSecureToken: true });
				this.token = data.idToken;
				localStorage.setItem("jwt-token", data.idToken);
				this.isAuthenticated = true;
				errorsStore.clearMessage();
			} catch (e: any) {
				errorsStore.setMessage({ value: error(e.response.data.error.message), type: "danger" }, 5000);
				throw new Error();
			}
		},
	},
});
