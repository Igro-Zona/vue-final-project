<template>
	<div
		class="breadcrumbs"
		v-if="back"
	>
		<RouterLink to="/">На главную</RouterLink>
	</div>
	<div
		class="card"
		data-theme="light"
	>
		<div class="card-title">
			<h2>{{ title }}</h2>
			<slot name="header"></slot>
		</div>

		<slot></slot>
	</div>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";

const props = defineProps({
	title: {
		type: String,
		required: true,
	},
	back: {
		type: Boolean,
		default: false,
	},
});

document.title = `${props.title} | Tinkoff`;
</script>

<style scoped>
.card-title {
	display: flex;
	justify-content: space-between;
}

.breadcrumbs > a {
	color: white;
	text-decoration: none;
	position: relative;
}

.breadcrumbs > a::before {
	content: "* ";
	position: absolute;
	left: -20px;
	top: -10px;
	font-size: 40px;
}
</style>
