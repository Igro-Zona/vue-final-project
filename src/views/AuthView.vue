<template>
	<form
		class="card"
		data-theme="light"
		@submit.prevent="onSubmit"
	>
		<h1>Войти в систему</h1>

		<fieldset>
			<label for="email">Email</label>
			<input
				id="email"
				type="email"
				autocomplete="email"
				:aria-invalid="eError ? true : false"
				v-model="email"
				@blur="eBlur"
			/>
			<small v-if="eError">{{ eError }}</small>

			<label for="password">Пароль</label>
			<input
				id="password"
				type="password"
				autocomplete="current-password"
				:aria-invalid="pError ? true : false"
				v-model="password"
				@blur="pBlur"
			/>
			<small v-if="pError">{{ pError }}</small>
		</fieldset>

		<button
			type="submit"
			:disabled="isSubmitting"
		>
			Войти
		</button>
	</form>
</template>

<script setup lang="ts">
import { useLoginForm } from "@/composables/useLoginForm";
import { useErrorsStore } from "@/stores/errors";
import { error } from "@/utils/error";
import { useRoute } from "vue-router";

const route = useRoute();
const errorsStore = useErrorsStore();

if (route.query.message) {
	errorsStore.setMessage({ value: error(route.query.message), type: "warning" }, 4000);
}

const { isSubmitting, onSubmit, email, eError, eBlur, password, pError, pBlur } = useLoginForm();
</script>
