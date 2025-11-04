<template>
	<details>
		<summary>
			<h3>{{ props.question.title }} <-</h3>
		</summary>
		<p>{{ props.question.text }} <-</p>
	</details>
</template>

<script setup lang="ts">
const props = defineProps(["question"]);
</script>
