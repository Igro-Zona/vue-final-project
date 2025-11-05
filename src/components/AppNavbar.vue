<template>
	<header
		class="header"
		data-theme="light"
	>
		<h1 class="title">Tinkoff</h1>
		<nav class="nav">
			<ul>
				<li>
					<RouterLink to="/home">Заявки</RouterLink>
				</li>
				<li>
					<RouterLink to="/home/help">Помощь</RouterLink>
				</li>
				<li>
					<a
						href="#!"
						@click.prevent="sidebarStore.toogle"
						>Сообщения</a
					>
				</li>
				<li>
					<a
						href="/auth"
						@click.prevent="logout"
						>Выход</a
					>
				</li>
			</ul>
		</nav>
	</header>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/authStore";
import { useSidebarStore } from "@/stores/sidebar";
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();
const authStore = useAuthStore();
const sidebarStore = useSidebarStore();

function logout() {
	authStore.logout();
	router.push("/auth");
}
</script>

<style scoped>
.header {
	background-color: #fff;
	display: flex;
	justify-content: space-between;
	padding: 10px 20px;
	align-items: center;
}

.title {
	margin-bottom: 0;
}
</style>
