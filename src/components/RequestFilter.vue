<template>
	<div class="flex max-w-3xl gap-7 items-center">
		<UFormField>
			<UInput
				type="text"
				placeholder="Поиск по имени"
				v-model.trim="model.name"
			/>
		</UFormField>
		<UFormField>
			<USelect
				class="w-48"
				placeholder="Выберите статус"
				v-model="model.status"
				:items="items"
			/>
		</UFormField>
		<UButton
			class="cursor-pointer"
			type="button"
			v-if="isActive"
			@click="reset"
		>
			Очистить
		</UButton>
	</div>
</template>

<script setup lang="ts">
import type { SelectItem } from "@nuxt/ui";
import { computed, ref } from "vue";

defineEmits(["update"]);
const model = defineModel<{ name: string; status: string }>({ required: true });
const isActive = computed(() => !!model.value.name || !!model.value.status);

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

function reset() {
	model.value.name = "";
	model.value.status = "";
}
</script>
