<template>
	<UCollapsible
		class="flex flex-col gap-2 w-96 mt-2"
		:open="true"
	>
		<UButton
			:label="props.question.title"
			color="neutral"
			variant="subtle"
			trailing-icon="i-lucide-chevron-down"
			block
		/>

		<template #content>
			<UCard variant="subtle">{{ props.question.text }}</UCard>
		</template>
	</UCollapsible>
</template>

<script setup lang="ts">
const props = defineProps(["question"]);
</script>
