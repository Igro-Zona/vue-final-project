<template>
	<span :class="['badge', className]">{{ text }}</span>
</template>

<script setup lang="ts">
import { ref, toRefs, watch } from "vue";

const STATUS_MAP: Record<string, string> = {
	active: "Активен",
	done: "Завершен",
	cancelled: "Отменен",
	pending: "Выполняется",
};

const props = defineProps({
	type: {
		type: String,
		required: true,
		validator(value: string) {
			return ["active", "cancelled", "done", "pending"].includes(value);
		},
	},
});

const { type } = toRefs(props);

const text = ref(STATUS_MAP[type.value]);
const className = ref(type);

watch(type, (value) => {
	className.value = value;
	text.value = STATUS_MAP[value];
});
</script>

<style scoped>
.badge {
	font-size: 16px;
	border: 1px solid currentColor;
	padding: 4px 10px;
	border-radius: 16px;
}

.done,
.active {
	color: green;
}

.cancelled {
	color: red;
}

.pending {
	color: orange;
}
</style>
