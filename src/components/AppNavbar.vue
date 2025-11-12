<template>
	<UHeader
		:toggle="true"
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
							href="/auth"
							class="text-xl underline hover:opacity-70"
							@click.prevent="logout"
							>Выход</a
						>
					</li>
				</ul>
			</nav>
			<UColorModeButton
				class="cursor-pointer ml-2"
				color="neutral"
				variant="subtle"
			/>
		</template>
		<template #toggle>
			<USlideover
				title="Интересные Новости"
				:close="{
					class: 'cursor-pointer',
				}"
			>
				<UButton
					class="cursor-pointer ml-2"
					icon="i-lucide-menu"
					color="neutral"
					variant="subtle"
				></UButton>
				<template #body>
					<div class="flex flex-col gap-4">
						<p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet, explicabo.</p>
						<p>
							Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus nisi facilis tempore
							minima velit, soluta incidunt cumque accusamus dolor deserunt?
						</p>
						<p>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem incidunt esse neque,
							voluptatum facilis debitis.
						</p>
					</div>
				</template>
			</USlideover>
		</template>
	</UHeader>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/authStore";
import { RouterLink, useRouter } from "vue-router";

const router = useRouter();
const authStore = useAuthStore();

function logout() {
	authStore.logout();
	router.push("/auth");
}
</script>
