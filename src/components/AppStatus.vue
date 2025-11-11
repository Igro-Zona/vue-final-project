<template>
	<UBadge
		class="pl-4 pr-4 rounded-2xl"
		variant="subtle"
		:color="color"
		>{{ text }}</UBadge
	>
</template>

<script setup lang="ts">
import { computed, toRefs } from "vue";

type Colors = "success" | "error" | "warning";

const STATUS_TEXT_MAP: Record<string, string> = {
	active: "Активен",
	done: "Завершен",
	cancelled: "Отменен",
	pending: "Выполняется",
};

const STATUS_COLOR_MAP: Record<string, Colors> = {
	active: "success",
	done: "success",
	cancelled: "error",
	pending: "warning",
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

const text = computed(() => STATUS_TEXT_MAP[type.value]);
const color = computed(() => STATUS_COLOR_MAP[type.value]);
</script>
