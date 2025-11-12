<template>
	<AppLoader v-if="loading" />

	<AppPage
		v-else
		title="Список заявок"
	>
		<template #header>
			<UModal
				v-model:open="open"
				title="Создать заявку"
				:close="{
					class: 'cursor-pointer',
				}"
				@close:prevent="onClose"
			>
				<UButton
					class="cursor-pointer pt-3 pb-3 pl-4 pr-4"
					type="button"
					@click="openModal"
				>
					Создать
				</UButton>
				<template #body>
					<component
						:is="RequestModal"
						v-show="open"
						@close="onClose"
					/>
				</template>
			</UModal>
		</template>

		<RequestFilter v-model="filter" />
		<RequestTable :requests="requests" />
	</AppPage>
</template>

<script setup lang="ts">
import AppLoader from "@/components/ui/AppLoader.vue";
import AppPage from "@/components/AppPage.vue";
import RequestFilter from "@/components/RequestFilter.vue";
import RequestModal from "@/components/RequestModal.vue";
import RequestTable from "@/components/RequestTable.vue";
import { useRequestStore } from "@/stores/requestStore";
import { computed, onMounted, ref } from "vue";
import { useErrorStore } from "@/stores/errorStore";
import type { Request } from "@/stores/requestStore";

const open = ref(false);
const loading = ref(false);
const filter = ref({ name: "", status: "" });

function openModal() {
	open.value = true;
}

function onClose() {
	open.value = false;
}

const toast = useToast();
onMounted(async () => {
	try {
		loading.value = true;
		await requestsStore.load();
	} catch {
		const errorStore = useErrorStore();
		if (errorStore.error) {
			toast.add(errorStore.error);
		}
	} finally {
		loading.value = false;
	}
});

const requestsStore = useRequestStore();
const requests = computed(() =>
	requestsStore.requests
		.filter((r: Request) => {
			if (filter.value.name) {
				return r.fio.includes(filter.value.name);
			}
			return r;
		})
		.filter((r: Request) => {
			if (filter.value.status) {
				return filter.value.status === r.status;
			}
			return r;
		}),
);
</script>
