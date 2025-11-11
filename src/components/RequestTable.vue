<template>
	<h3
		class="text-center"
		v-if="requests.length === 0"
	>
		Заявок пока нет
	</h3>
	<table
		class="mt-2"
		v-else
	>
		<thead>
			<tr>
				<th>#</th>
				<th>ФИО</th>
				<th>Телефон</th>
				<th>Сумма</th>
				<th>Статус</th>
				<th>Действие</th>
			</tr>
		</thead>
		<tbody>
			<tr
				v-for="(response, index) in requests"
				:key="response.id"
			>
				<td>{{ index + 1 }}</td>
				<td>{{ response.fio }}</td>
				<td>{{ response.phone }}</td>
				<td>{{ currency(response.amount) }}</td>
				<td><AppStatus :type="response.status" /></td>
				<td>
					<RouterLink
						v-slot="{ navigate }"
						custom
						:to="{ name: 'Request', params: { id: response.id } }"
					>
						<UButton
							class="cursor-pointer pt-3 pb-3 pl-4 pr-4"
							@click="
								(e) => {
									void navigate(e);
								}
							"
						>
							Открыть
						</UButton>
					</RouterLink>
				</td>
			</tr>
		</tbody>
	</table>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import { currency } from "@/utils/currency";
import AppStatus from "./AppStatus.vue";

const { requests } = defineProps(["requests"]);
</script>

<style scoped>
table {
	border-collapse: collapse;
	width: 100%;
	font-size: 18px;
}
table,
th,
td {
	border: 1px solid rgb(91, 91, 96);
}
th,
td {
	padding: 16px;
	text-align: center;
}
</style>
