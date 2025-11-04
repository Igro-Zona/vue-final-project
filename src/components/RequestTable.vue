<template>
	<h3
		class="text"
		v-if="requests.length === 0"
	>
		Заявок пока нет
	</h3>
	<table v-else>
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
						<button
							class="contrast"
							@click="navigate"
						>
							Открыть
						</button>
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
.text {
	text-align: center;
}
</style>
