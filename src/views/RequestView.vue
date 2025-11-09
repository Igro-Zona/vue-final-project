<template>
	<AppLoader v-if="loading" />
	<AppPage
		title="Заявка"
		v-else-if="request"
		back
	>
		<p><strong>Имя владельца</strong>: {{ request.fio }}</p>
		<p><strong>Телефон</strong>: {{ request.phone }}</p>
		<p><strong>Сумма</strong>: {{ currency(request.amount) }}</p>
		<p><strong>Статус</strong>: <AppStatus :type="request.status" /></p>

		<fieldset>
			<label for="status">Статус</label>
			<select
				id="status"
				v-model="status"
			>
				<option value="done">Завершен</option>
				<option value="cancelled">Отменен</option>
				<option value="active">Активен</option>
				<option value="pending">Выполняется</option>
			</select>
		</fieldset>

		<div class="flex">
			<button
				class="contrast"
				type="button"
				@click="remove"
			>
				Удалить
			</button>

			<button
				type="button"
				@click="update"
				v-if="hasChanges"
			>
				Обновить
			</button>
		</div>
	</AppPage>
	<h3 v-else>Заявки с ID = {{ id }}</h3>
</template>

<script setup lang="ts">
import AppLoader from "@/components/ui/AppLoader.vue";
import AppPage from "@/components/AppPage.vue";
import AppStatus from "@/components/AppStatus.vue";
import { useRequestStore } from "@/stores/requestStore";
import { currency } from "@/utils/currency";
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const requestStore = useRequestStore();
const loading = ref(true);
const route = useRoute();
const router = useRouter();

const request = ref({});
const id = route.params.id;
const status = ref();

const hasChanges = computed(() => request.value.status !== status.value);

onMounted(async () => {
	loading.value = true;
	request.value = await requestStore.loadById(id!);
	status.value = request.value.status;
	loading.value = false;
});

async function remove() {
	await requestStore.remove(id);
	router.push("/");
}

async function update() {
	const data = { ...request.value, status: status.value, id };
	await requestStore.update(data);
	request.value.status = status.value;
}
</script>

<style scoped>
.flex {
	display: flex;
	gap: 20px;
}
</style>
