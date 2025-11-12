<template>
	<UForm
		class="bg-muted rounded-xl border border-primary p-4"
		:schema="schema"
		:state="state"
		@submit="onSubmit"
	>
		<div class="flex justify-between items-center">
			<h1 class="text-4xl font-bold">Войти в систему</h1>
			<UColorModeButton
				class="cursor-pointer hover:bg-accented"
				variant="subtle"
			/>
		</div>

		<UFormField
			class="mt-4"
			label="Email"
			name="email"
			required
			size="xl"
		>
			<UInput
				class="w-full"
				placeholder="Введите ваш email"
				type="email"
				autocomplete="email"
				v-model="state.email"
			/>
		</UFormField>

		<UFormField
			class="mt-4"
			label="Пароль"
			name="password"
			required
			size="xl"
		>
			<UInput
				class="w-full"
				placeholder="Введите ваш пароль"
				type="password"
				autocomplete="current-password"
				v-model="state.password"
		/></UFormField>

		<UButton
			class="w-full justify-center mt-4 text-md pt-2 pb-2 cursor-pointer"
			type="submit"
			:disabled="isSubmitting"
		>
			Войти
		</UButton>
	</UForm>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { error } from "@/utils/error";
import { useLoginForm } from "@/composables/useLoginForm";
import { watch } from "vue";

const { onSubmit, schema, state, loginError, isSubmitting } = useLoginForm();
const route = useRoute();
const toast = useToast();

watch(loginError, (newError) => {
	if (newError) {
		toast.add(newError);
	}
});

if (route.query.message) {
	const errorMessage = route.query.message as string;
	toast.add({
		title: "Осторожно!",
		description: error(errorMessage),
		progress: true,
		color: "warning",
	});
}
</script>
