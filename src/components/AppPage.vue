<template>
	<UBreadcrumb
		class="breadcrumbs"
		:items="items"
		v-if="back"
	>
		<template #item>
			<RouterLink
				to="/home"
				class="hover:opacity-90"
				>{{ `<-` }} На главную</RouterLink
			>
		</template>
	</UBreadcrumb>

	<div class="flex justify-between items-center">
		<h2 class="text-2xl font-bold">{{ title }}</h2>
		<slot name="header"></slot>
	</div>

	<slot></slot>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ref } from "vue";
import type { BreadcrumbItem } from "@nuxt/ui";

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

const items = ref<BreadcrumbItem[]>([
	{
		label: "На главную",
	},
]);

document.title = `${props.title} | Tinkoff`;
</script>
