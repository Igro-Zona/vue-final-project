<template>
	<form @submit.prevent="onSubmit">
		<fieldset>
			<label for="fio">ФИО</label>
			<input
				type="text"
				id="fio"
				v-model="fio"
				@blur="fBlur"
				:aria-invalid="meta.dirty ? !!fError : undefined"
			/>
			<small v-if="fError">{{ fError }}</small>
		</fieldset>

		<fieldset>
			<label for="phone">Телефон</label>
			<input
				type="tel"
				id="phone"
				v-model="phone"
				@blur="pBlur"
				:aria-invalid="meta.dirty ? !!pError : undefined"
			/>
			<small v-if="pError">{{ pError }}</small>
		</fieldset>

		<fieldset>
			<label for="amount">Сумма</label>
			<input
				type="number"
				id="amount"
				v-model.number="amount"
				@blur="aBlur"
				:aria-invalid="meta.dirty ? !!aError : undefined"
			/>
			<small v-if="aError">{{ aError }}</small>
		</fieldset>

		<fieldset>
			<label for="status">Статус</label>
			<select
				id="status"
				v-model="status"
			>
				<option value="done">Завершен</option>
				<option value="cancelled">Отменен</option>
				<option value="active">Активен</option>
				<option value="pending">Выполняется</option>
			</select>
		</fieldset>

		<button
			type="submit"
			:disabled="isSubmitting"
		>
			Создать
		</button>
	</form>
</template>

<script setup lang="ts">
import { useRequestForm } from "@/composables/useRequestForm";
import { useRequestStore } from "@/stores/requestStore";

const emit = defineEmits(["created"]);
const requestStore = useRequestStore();

async function submit(values: any) {
	await requestStore.create(values);
	emit("created", values);
}

const { fio, fError, fBlur, meta, phone, pError, pBlur, amount, aError, aBlur, status, isSubmitting, onSubmit } =
	useRequestForm(submit);
</script>

<style scoped></style>
