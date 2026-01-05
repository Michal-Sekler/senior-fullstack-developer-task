<template>
	<div>
		<h1>Admins Page</h1>
		<p>Welcome  {{ username }}</p>
	</div>
</template>

<script setup>
import { ref } from "vue"

const username = ref("")
</script>
