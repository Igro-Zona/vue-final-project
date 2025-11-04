import { defineStore } from "pinia";

type ErrorsState = {
	message: {
		value: string;
		type?: string;
	} | null;
};

export const useErrorsStore = defineStore("errors", {
	state: (): ErrorsState => ({ message: null }),
	getters: {
		getMessage: (state) => state.message,
	},
	actions: {
		setMessage(message: any, time?: number) {
			this.message = message;

			if (typeof time === "number") {
				setTimeout(() => {
					this.clearMessage();
				}, time);
			}
		},
		clearMessage() {
			this.message = null;
		},
	},
});
