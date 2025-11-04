<template>
	<div class="filter">
		<fieldset>
			<input
				type="text"
				placeholder="Поиск по имени"
				v-model.trim="model.name"
			/>
		</fieldset>
		<fieldset>
			<select v-model="model.status">
				<option
					disabled
					selected
				>
					Выберите статус
				</option>
				<option value="done">Завершен</option>
				<option value="cancelled">Отменен</option>
				<option value="active">Активен</option>
				<option value="pending">Выполняется</option>
			</select>
		</fieldset>
		<button
			class="secondary my-btn"
			type="button"
			v-if="isActive"
			@click="reset"
		>
			Очистить
		</button>
	</div>
</template>

<script setup lang="ts">
import { computed } from "vue";

defineEmits(["update"]);
const model = defineModel<{ name: string; status: string }>({ required: true });
const isActive = computed(() => !!model.value.name || !!model.value.status);

function reset() {
	model.value.name = "";
	model.value.status = "";
}
</script>

<style scoped>
.filter {
	display: flex;
	gap: 30px;
	max-width: 700px;
	align-items: center;
}

.my-btn {
	margin-bottom: auto;
}
</style>
