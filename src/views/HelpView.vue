<template>
	<AppPage
		back
		title="Помощь"
	>
		<QuestionItem
			:question="question"
			:key="question.title"
			v-for="question in questions"
		/>
	</AppPage>
</template>

<script setup lang="ts">
import AppPage from "@/components/AppPage.vue";
import QuestionItem from "@/components/QuestionItem.vue";

const questions = [
	{
		title: "Что есть в данной системе?",
		text: "Тут есть все, для того чтобы смотреть какие заявки человек добавлял",
	},
	{
		title: "Как тут работает авторизация",
		text: "Все реализовано через Firebase",
	},
];
</script>
