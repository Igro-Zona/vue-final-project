<template>
	<AppLoader v-if="loading" />
	<RouterView v-else />
</template>

<script setup lang="ts">
import AppLoader from "@/components/AppLoader.vue";
import { onMounted, ref } from "vue";
import { useValidateToken } from "@/composables/useValidateToken";

const loading = ref(true);

onMounted(() => {
	useValidateToken();
	loading.value = false;
});
</script>
