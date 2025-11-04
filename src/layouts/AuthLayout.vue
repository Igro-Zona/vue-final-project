<script setup lang="ts">
import ErrorMessage from "@/components/ErrorMessage.vue";
import { RouterView } from "vue-router";
</script>

<template>
	<div class="container">
		<ErrorMessage />
		<RouterView />
	</div>
</template>
