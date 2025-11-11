<template>
	<AppLoader v-if="loading" />

	<AppPage
		v-else
		title="Список заявок"
	>
		<template #header>
			<UButton
				class="cursor-pointer pt-3 pb-3 pl-4 pr-4"
				type="button"
				@click="modal = true"
			>
				Создать
			</UButton>
		</template>

		<RequestFilter v-model="filter" />
		<RequestTable :requests="requests" />

		<teleport to="body">
			<AppModal
				title="Создать заявку"
				v-if="modal"
				@close="modal = false"
			>
				<RequestModal @created="modal = false" />
			</AppModal>
		</teleport>
	</AppPage>
</template>

<script setup lang="ts">
import AppLoader from "@/components/ui/AppLoader.vue";
import AppModal from "@/components/AppModal.vue";
import AppPage from "@/components/AppPage.vue";
import RequestFilter from "@/components/RequestFilter.vue";
import RequestModal from "@/components/RequestModal.vue";
import RequestTable from "@/components/RequestTable.vue";
import { useRequestStore } from "@/stores/requestStore";
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useErrorStore } from "@/stores/errorStore";
import type { Request } from "@/stores/requestStore";

const modal = ref(false);
const loading = ref(false);
const filter = reactive({ name: "", status: "" });
watch(filter, (value) => console.log(value));

const toast = useToast();
onMounted(async () => {
	try {
		loading.value = true;
		await requestsStore.load();
		loading.value = false;
	} catch {
		const errorStore = useErrorStore();
		if (errorStore.error) {
			toast.add(errorStore.error);
		}
	}
});

const requestsStore = useRequestStore();
const requests = computed(() =>
	requestsStore.requests
		.filter((r: Request) => {
			if (filter.name) {
				return r.fio.includes(filter.name);
			}
			return r;
		})
		.filter((r: Request) => {
			if (filter.status) {
				return filter.status === r.status;
			}
			return r;
		}),
);
</script>
