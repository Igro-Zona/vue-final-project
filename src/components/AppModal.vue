<template>
	<div
		class="modal-backdrop"
		@click="$emit('close')"
	></div>
	<div
		class="modal"
		data-theme="light"
	>
		<h3 v-if="title">{{ title }}</h3>

		<slot></slot>
	</div>
</template>

<script setup lang="ts">
const emits = defineEmits(["close"]);
const { title } = defineProps({
	title: {
		type: String,
		required: true,
	},
});
</script>

<style scoped>
.modal-backdrop {
	position: absolute;
	inset: 0;
	background-color: rgba(70, 70, 70, 0.2);
	z-index: 999;
}

.modal {
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -400px);
	background-color: #fff;
	padding: 2rem;
	border-radius: 8px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
	z-index: 1000;
	max-width: 90%;
	width: 800px;
}
</style>
