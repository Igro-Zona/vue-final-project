<template>
	<AppLoader v-if="loading" />
	<AppPage
		:title="`Заявка №${id}`"
		v-else-if="request"
		back
	>
		<UCard
			role="group"
			class="mt-2"
			variant="subtle"
		>
			<template #header>
				<p><strong>Имя владельца</strong>: {{ request.fio }}</p>
				<p><strong>Телефон</strong>: {{ request.phone }}</p>
				<p><strong>Сумма</strong>: {{ currency(request.amount) }}</p>
				<p><strong>Статус</strong>: <AppStatus :type="request.status" /></p>
			</template>

			<label class="flex gap-6 items-center">
				<span>Статус:</span>
				<USelect
					id="status"
					v-model="status"
					:items="items"
				/>
			</label>

			<div class="flex gap-5 mt-3">
				<UButton
					class="cursor-pointer"
					type="button"
					@click="remove"
				>
					Удалить
				</UButton>

				<UButton
					class="cursor-pointer"
					type="button"
					@click="update"
					v-if="hasChanges"
				>
					Обновить
				</UButton>
			</div>
		</UCard>
	</AppPage>
	<h3 v-else>Заявки с ID = {{ id }} не найдена</h3>
</template>

<script setup lang="ts">
import type { Request } from "@/stores/requestStore";
import AppLoader from "@/components/ui/AppLoader.vue";
import AppPage from "@/components/AppPage.vue";
import AppStatus from "@/components/AppStatus.vue";
import { useRequestStore } from "@/stores/requestStore";
import { currency } from "@/utils/currency";
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useErrorStore } from "@/stores/errorStore";
import type { SelectItem } from "@nuxt/ui";

const items = ref<SelectItem[]>([
	{
		label: "Завершен",
		value: "done",
	},
	{
		label: "Отменен",
		value: "cancelled",
	},
	{
		label: "Активен",
		value: "active",
	},
	{
		label: "Выполняется",
		value: "pending",
	},
]);

const loading = ref(true);
const status = ref();
const request = ref<Request | null>(null);
const hasChanges = computed(() => request.value !== null && request.value.status !== status.value);

const requestStore = useRequestStore();
const route = useRoute();
const id = route.params.id;
const errorStore = useErrorStore();
const toast = useToast();
onMounted(async () => {
	try {
		loading.value = true;
		request.value = await requestStore.loadById(id);
		status.value = request.value?.status;
	} catch {
		if (errorStore.error) {
			toast.add(errorStore.error);
		}
	} finally {
		loading.value = false;
	}
});

const router = useRouter();
async function remove() {
	try {
		await requestStore.remove(id);
		router.push("/");
	} catch {
		if (errorStore.error) {
			toast.add(errorStore.error);
		}
	}
}

async function update() {
	try {
		const data = { ...request.value!, status: status.value, id };
		await requestStore.update(data);
		request.value!.status = status.value;
	} catch {
		if (errorStore.error) {
			toast.add(errorStore.error);
		}
	}
}
</script>
