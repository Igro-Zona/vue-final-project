import * as z from "zod";
import { computed, reactive, ref } from "vue";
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
	const isSubmitting = ref(false);

	async function onSubmit(event: FormSubmitEvent<Schema>) {
		isSubmitting.value = true;
		try {
			await authStore.login(event.data);
			errorStore.clearError();
			router.push("/home");
		} catch (e: unknown) {
			if (e instanceof Error) {
				console.error(e.message);
			} else {
				console.error(e);
			}

			state.email = "";
			state.password = "";
		} finally {
			isSubmitting.value = false;
		}
	}

	return { schema, state, onSubmit, loginError, isSubmitting };
}
