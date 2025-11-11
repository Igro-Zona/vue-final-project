import { defineStore } from "pinia";
import { useAuthStore } from "./authStore";
import { useErrorStore } from "./errorStore";
import requestAxios from "@/axios/request";

export type Request = {
	amount: number;
	fio: string;
	id: string | string[] | undefined;
	phone: string;
	status: string;
};

type RequestState = {
	requests: Request[];
};

export const useRequestStore = defineStore("request", {
	state: (): RequestState => ({
		requests: [],
	}),
	actions: {
		setRequests(requests: Request[]) {
			this.requests = requests;
		},
		addRequest(request: Request) {
			this.requests.push(request);
		},
		async create(payload: Request) {
			const authStore = useAuthStore();
			const errorStore = useErrorStore();
			try {
				const { data } = await requestAxios.post(`/requests.json?auth=${authStore.token}`, payload);
				this.addRequest({ ...payload, id: data.name });
				errorStore.setError({
					title: "Отлично!",
					description: "Заявка успешно создана",
					color: "primary",
					progress: true,
				});
			} catch (e: unknown) {
				if (e instanceof Error) {
					errorStore.setError({
						title: "Ошибка!",
						description: e.message,
						color: "error",
						progress: true,
					});
				} else {
					errorStore.setError({
						title: "Ошибка!",
						description: String(e),
						color: "error",
						progress: true,
					});
				}
				throw new Error();
			}
		},
		async load() {
			const authStore = useAuthStore();
			try {
				const { data } = await requestAxios.get(`/requests.json?auth=${authStore.token}`);
				const requests = Object.keys(data).map((id) => ({ ...data[id], id }));
				console.log(requests);
				this.setRequests(requests);
			} catch (e: unknown) {
				const errorStore = useErrorStore();
				if (e instanceof Error) {
					errorStore.setError({
						title: "Ошибка!",
						description: e.message,
						color: "error",
						progress: true,
					});
					throw new Error("Ошибка: " + e.message);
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
		async loadById(id: string | string[] | undefined) {
			const authStore = useAuthStore();
			try {
				const { data } = await requestAxios.get(`/requests/${id}.json?auth=${authStore.token}`);
				return data;
			} catch (e: unknown) {
				const errorStore = useErrorStore();
				if (e instanceof Error) {
					errorStore.setError({
						title: "Ошибка!",
						description: e.message,
						color: "error",
						progress: true,
					});
				} else {
					errorStore.setError({
						title: "Ошибка!",
						description: String(e),
						color: "error",
						progress: true,
					});
				}
				throw new Error();
			}
		},
		async remove(id: string | string[] | undefined) {
			const authStore = useAuthStore();
			const errorStore = useErrorStore();
			try {
				await requestAxios.delete(`/requests/${id}.json?auth=${authStore.token}`);
				errorStore.setError({
					title: "Отлично!",
					description: "Заявка удалена",
					color: "primary",
					progress: true,
				});
			} catch (e: unknown) {
				if (e instanceof Error) {
					errorStore.setError({
						title: "Ошибка!",
						description: e.message,
						color: "error",
						progress: true,
					});
				} else {
					errorStore.setError({
						title: "Ошибка!",
						description: String(e),
						color: "error",
						progress: true,
					});
				}
				throw new Error();
			}
		},
		async update(request: Request) {
			const authStore = useAuthStore();
			const errorStore = useErrorStore();
			try {
				await requestAxios.put(`/requests/${request.id}.json?auth=${authStore.token}`, request);
				errorStore.setError({
					title: "Отлично!",
					description: "Заявка обновлена",
					color: "primary",
					progress: true,
				});
			} catch (e: unknown) {
				if (e instanceof Error) {
					errorStore.setError({
						title: "Ошибка!",
						description: e.message,
						color: "error",
						progress: true,
					});
				} else {
					errorStore.setError({
						title: "Ошибка!",
						description: String(e),
						color: "error",
						progress: true,
					});
				}
				throw new Error();
			}
		},
	},
});
