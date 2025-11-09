<template>
	<div
		v-if="message"
		:class="['card', 'alert', message.type]"
		data-theme="light"
	>
		<p class="alert-title">{{ title }}</p>
		<p>{{ message.value }}</p>
		<span
			class="close-button"
			name="Закрыть сообщение"
			aria-label="Закрыть сообщение"
			@click="close"
			>&times;</span
		>
	</div>
</template>

<script setup lang="ts">
import { useErrorStore } from "@/stores/errorStore";
import { computed } from "vue";

const errorsStore = useErrorStore();
const message = computed(() => errorsStore.getMessage);

const TITLE_MAP = {
	primary: "Успешно!",
	danger: "Ошибка",
	warning: "Внимание",
};

const title = computed(() => (message.value!.type ? TITLE_MAP[message.value.type] : null));

function close() {
	errorsStore.clearMessage();
}
</script>

<style scoped>
.alert {
	position: relative;
	border-radius: 0;
	padding-top: 10px;
	border-left: 10px white solid;
}

.alert-title {
	font-size: 32px;
	font-weight: 500;
}

.primary {
	border-color: green;
}

.warning {
	border-color: yellow;
}

.danger {
	border-color: red;
}

.close-button {
	position: absolute;
	top: 0;
	right: 0;
	color: black;
	font-size: 30px;
	padding-inline: 10px;
	cursor: pointer;
}
</style>
