<template>
	<component
		:is="layout"
		v-if="layout"
	/>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { computed } from "vue";

import AuthLayout from "./layouts/AuthLayout.vue";
import MainLayout from "./layouts/MainLayout.vue";

type LayoutsKey = "auth" | "main";

const layouts: Record<LayoutsKey, any> = {
	auth: AuthLayout,
	main: MainLayout,
};

const route = useRoute();
const layout = computed(() => layouts[route.meta.layout as LayoutsKey]);
</script>

<style lang="scss">
.card {
	background-color: #fff;
	border-radius: 16px;
	padding: 20px 10px 10px;
	margin-top: 16px;
}

.active-link {
	font-weight: bolder;
	text-decoration: underline !important;
}
</style>
