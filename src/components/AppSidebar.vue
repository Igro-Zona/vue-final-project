<template>
	<aside
		v-if="sidebar"
		class="sidebar"
		data-theme="light"
	>
		<span
			class="x"
			@click="close"
			>&times;</span
		>

		<p>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores eaque, magnam ex deserunt cum sed eum
			minima assumenda, culpa atque, eveniet fuga nam. Aliquam accusantium repellat, at facere a pariatur, error
			nulla laudantium nostrum iusto earum voluptate? Eveniet, cupiditate vero.
		</p>
	</aside>
</template>

<script setup lang="ts">
import { useSidebarStore } from "@/stores/sidebar";
import { computed } from "vue";

const sidebarStore = useSidebarStore();
const sidebar = computed(() => sidebarStore.getSidebar);

function close() {
	sidebarStore.toogle();
}
</script>

<style scoped>
.sidebar {
	position: fixed;
	top: 0;
	right: 0;
	width: 300px;
	height: 100%;
	background: #f5f5f5;
	box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
	padding: 1rem;
}

.x {
	color: black;
	font-size: 40px;
	text-align: right;
	cursor: pointer;
}
</style>
