<template>
	<UHeader
		title="Tinkoff"
		class="border-b-black border-b-2 bg-primary-300 text-black"
	>
		<template #left>
			<RouterLink
				to="/home"
				class="text-4xl font-bold hover:opacity-80"
			>
				<h1>Tinkoff</h1>
			</RouterLink>
		</template>
		<template #right>
			<nav class="nav">
				<ul class="flex gap-4">
					<li>
						<RouterLink
							to="/home"
							class="text-xl underline hover:opacity-70"
							>Заявки</RouterLink
						>
					</li>
					<li>
						<RouterLink
							to="/home/help"
							class="text-xl underline hover:opacity-70"
							>Помощь</RouterLink
						>
					</li>
					<li>
						<a
							href="#!"
							class="text-xl underline hover:opacity-70"
							@click.prevent="sidebarStore.toogle"
							>Сообщения</a
						>
					</li>
					<li>
						<a
							href="/auth"
							class="text-xl underline hover:opacity-70"
							@click.prevent="logout"
							>Выход</a
						>
					</li>
				</ul>
			</nav>
			<UColorModeButton
				class="cursor-pointer hover:bg-primary-400 ml-2"
				color="error"
			/>
		</template>
	</UHeader>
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
