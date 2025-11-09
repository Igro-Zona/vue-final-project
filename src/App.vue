<template>
	<UApp :toaster="toaster">
		<AppLoader v-if="loading" />
		<RouterView v-else />
	</UApp>
</template>

<script setup lang="ts">
import type { ToasterProps } from "@nuxt/ui";
import AppLoader from "@/components/AppLoader.vue";
import { onMounted, ref } from "vue";
import { useValidateToken } from "@/composables/useValidateToken";

const toaster: ToasterProps = { position: "top-right", duration: 4000, max: 3, expand: true };

const loading = ref(true);
onMounted(() => {
	useValidateToken();
	loading.value = false;
});
</script>

<style lang="scss">
.active-link {
	font-weight: bolder;
	text-decoration: underline !important;
}
</style>
