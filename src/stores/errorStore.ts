import { defineStore } from "pinia";

type ErrorState = {
	error: Error | null;
};

type Error = {
	title: string;
	description: string;
	color?: ToastColor;
	progress?: boolean;
};

type ToastColor = "error" | "primary" | "secondary" | "success" | "info" | "warning" | "neutral";

export const useErrorStore = defineStore("error", {
	state: (): ErrorState => ({
		error: null,
	}),
	actions: {
		setError(error: Error) {
			this.error = error;
		},
		clearError() {
			this.error = null;
		},
	},
});
