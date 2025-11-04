<template>
	<AppLoader v-if="loading" />
	<KeepAlive v-else>
		<AppPage title="Список заявок">
			<template #header>
				<button
					type="button"
					@click="modal = true"
				>
					Создать
				</button>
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
	</KeepAlive>
</template>
s
<script setup lang="ts">
import AppLoader from "@/components/AppLoader.vue";
import AppModal from "@/components/AppModal.vue";
import AppPage from "@/components/AppPage.vue";
import RequestFilter from "@/components/RequestFilter.vue";
import RequestModal from "@/components/RequestModal.vue";
import RequestTable from "@/components/RequestTable.vue";
import { useRequestStore } from "@/stores/request";
import { computed, onMounted, ref, watch } from "vue";

const requestsStore = useRequestStore();

const modal = ref(false);
const loading = ref(false);
const filter = ref({ name: "", status: "" });

watch(filter, (value) => console.log(value), { deep: true });

onMounted(async () => {
	loading.value = true;
	await requestsStore.load();
	loading.value = false;
});

const requests = computed(() =>
	requestsStore.getRequests
		.filter((r: any) => {
			if (filter.value.name) {
				return r.fio.includes(filter.value.name);
			}
			return r;
		})
		.filter((r: any) => {
			if (filter.value.status) {
				return filter.value.status === r.status;
			}
			return r;
		}),
);
</script>
