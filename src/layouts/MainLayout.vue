<template>
	<AppNavbar />
	<AppSidebar />
	<div class="container">
		<ErrorMessage />
		<RouterView />
	</div>
</template>

<script setup lang="ts">
import AppNavbar from "@/components/AppNavbar.vue";
import AppSidebar from "@/components/AppSidebar.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import { RouterView } from "vue-router";
</script>
