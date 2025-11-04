import requestAxios from "@/axios/request";
import { defineStore } from "pinia";
import { computed } from "vue";
import { useAuthStore } from "./auth";
import { useErrorsStore } from "./errors";

export const useRequestStore = defineStore("request", {
	state: () => ({
		requests: [] as any,
	}),
	getters: {
		getRequests: (state) => state.requests,
	},
	actions: {
		setRequests(requests: any) {
			this.requests = requests;
		},
		addRequest(request: any) {
			this.requests.push(request);
		},

		async create(payload: any) {
			const errorsStore = useErrorsStore();
			try {
				const authStore = useAuthStore();
				const token = computed(() => authStore.getToken);
				const { data } = await requestAxios.post(`/requests.json?auth=${token.value}`, payload);
				this.addRequest({ ...payload, id: data.name });
				errorsStore.setMessage({ value: "Заявка успешно создана", type: "primary" }, 4000);
			} catch (error: any) {
				errorsStore.setMessage({ value: error.message, type: "danger" }, 10000);
			}
		},
		async load() {
			const errorsStore = useErrorsStore();
			try {
				const authStore = useAuthStore();
				const token = computed(() => authStore.getToken);
				const { data } = await requestAxios.get(`/requests.json?auth=${token.value}`);
				const requests = Object.keys(data).map((id) => ({ ...data[id], id }));
				this.setRequests(requests);
			} catch (error: any) {
				errorsStore.setMessage({ value: error.message, type: "danger" });
			}
		},
		async loadById(id: string | string[]) {
			const errorsStore = useErrorsStore();
			try {
				const authStore = useAuthStore();
				const token = computed(() => authStore.getToken);
				const { data } = await requestAxios.get(`/requests/${id}.json?auth=${token.value}`);
				return data;
			} catch (error: any) {
				errorsStore.setMessage({ value: error.message, type: "danger" });
			}
		},
		async remove(id: string | string[]) {
			const errorsStore = useErrorsStore();
			try {
				const authStore = useAuthStore();
				const token = computed(() => authStore.getToken);
				await requestAxios.delete(`/requests/${id}.json?auth=${token.value}`);
				errorsStore.setMessage({ value: "Заявка удалена", type: "primary" }, 2000);
			} catch (error: any) {
				errorsStore.setMessage({ value: error.message, type: "danger" });
			}
		},
		async update(request: any) {
			const errorsStore = useErrorsStore();
			try {
				const authStore = useAuthStore();
				const token = computed(() => authStore.getToken);
				await requestAxios.put(`/requests/${request.id}.json?auth=${token.value}`, request);
				errorsStore.setMessage({ value: "Заявка обновлена", type: "primary" }, 2000);
			} catch (error: any) {
				errorsStore.setMessage({ value: error.message, type: "danger" });
			}
		},
	},
});
