<template>
	<UForm
		:schema="schema"
		:state="state"
		@submit="onSubmit"
	>
		<UFormField
			label="ФИО"
			name="fio"
			required
			size="xl"
		>
			<UInput
				class="w-full"
				type="text"
				v-model="state.fio"
			/>
		</UFormField>

		<UFormField
			class="mt-4"
			label="Телефон"
			name="phone"
			required
			size="xl"
		>
			<UInput
				class="w-full"
				type="tel"
				autocomplete="tel"
				v-model="state.phone"
			/>
		</UFormField>

		<UFormField
			class="mt-4"
			label="Сумма"
			name="amount"
			required
			size="xl"
		>
			<UInput
				class="w-full"
				type="number"
				v-model="state.amount"
			/>
		</UFormField>

		<label class="flex gap-4 mt-4"
			><span>Статус</span>
			<USelect
				class="w-48"
				v-model="state.status"
				:items="items"
			/>
		</label>

		<UButton
			class="mt-4 cursor-pointer pl-4 pr-4"
			type="submit"
			:disabled="isSubmitting"
		>
			Создать
		</UButton>
	</UForm>
</template>

<script setup lang="ts">
import { useRequestForm, type RequestSchema } from "@/composables/useRequestForm";
import { watch, ref } from "vue";
import type { FormSubmitEvent, SelectItem } from "@nuxt/ui";
import { useRequestStore } from "@/stores/requestStore";
import { useErrorStore } from "@/stores/errorStore";

const items = ref<SelectItem[]>([
	{
		label: "Завершен",
		value: "done",
	},
	{
		label: "Отменен",
		value: "cancelled",
	},
	{
		label: "Активен",
		value: "active",
	},
	{
		label: "Выполняется",
		value: "pending",
	},
]);

const emits = defineEmits(["close"]);
const toast = useToast();
const { schema, state, requestError } = useRequestForm();
const isSubmitting = ref(false);

async function onSubmit(event: FormSubmitEvent<RequestSchema>) {
	const requestStore = useRequestStore();
	const errorStore = useErrorStore();
	try {
		isSubmitting.value = true;
		await requestStore.create(event.data);
		errorStore.clearError();
		emits("close");
	} catch (e: unknown) {
		if (e instanceof Error) {
			console.error(e.message);
		} else {
			console.error(e);
		}

		state.fio = "";
		state.phone = "";
		state.amount = 0;
		state.status = "active";
	} finally {
		isSubmitting.value = false;
	}
}

watch(requestError, (newError) => {
	if (newError) {
		toast.add(newError);
	}
});
</script>
