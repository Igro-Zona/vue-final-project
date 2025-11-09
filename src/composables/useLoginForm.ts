import * as z from "zod";
import { computed, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
import type { FormSubmitEvent } from "@nuxt/ui";
import { useErrorStore } from "@/stores/errorStore";

export type Schema = {
	email: string;
	password: string;
};

export function useLoginForm() {
	const schema = z.object({
		email: z.email("Это не email"),
		password: z.string().trim().min(6, "Пароль должен быть больше 5 букв"),
	});

	const state = reactive<Partial<Schema>>({
		email: "",
		password: "",
	});

	const router = useRouter();
	const authStore = useAuthStore();
	const errorStore = useErrorStore();
	const loginError = computed(() => errorStore.error);

	async function onSubmit(event: FormSubmitEvent<Schema>) {
		try {
			await authStore.login(event.data);
			errorStore.error = null;
			router.push("/home");
		} catch (e: unknown) {
			if (e instanceof Error) {
				console.error(e.message);
			} else {
				console.error(e);
			}

			state.email = "";
			state.password = "";
		}
	}

	return { schema, state, onSubmit, loginError };
}
