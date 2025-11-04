<template>
	<div class="loader"></div>
</template>

<style scoped>
.loader {
	width: 48px;
	height: 48px;
	border: 5px solid #e0e0e0;
	border-top: 5px solid #ffff2c;
	border-radius: 50%;
	animation: spin 1s linear infinite;
	margin: 20px auto;
}

@keyframes spin {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(360deg);
	}
}
</style>
