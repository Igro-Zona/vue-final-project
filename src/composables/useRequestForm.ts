import { useErrorStore } from "@/stores/errorStore";
import { computed, reactive } from "vue";
import { type Request } from "@/stores/requestStore";
import * as z from "zod";

export type RequestSchema = Omit<Request, "id">;

export function useRequestForm() {
	const schema = z.object({
		fio: z.string().trim(),
		phone: z
			.string()
			.trim()
			.regex(/^\+7\d{10}$/, { error: "Номер должен быть в формате +7XXXXXXXXXX" }),
		amount: z.number().min(0, "Сумма не может быть меньше 0"),
		status: z.string(),
	});

	const state = reactive<RequestSchema>({
		fio: "",
		phone: "",
		amount: 0,
		status: "active",
	});

	const errorStore = useErrorStore();
	const requestError = computed(() => errorStore.error);

	return { schema, state, requestError };
}
