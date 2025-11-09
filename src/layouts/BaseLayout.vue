<template>
	<UContainer class="mt-4">
		<ErrorMessage />
		<RouterView />
	</UContainer>
</template>

<script setup lang="ts">
import ErrorMessage from "@/components/ErrorMessage.vue";
import { RouterView } from "vue-router";
</script>
