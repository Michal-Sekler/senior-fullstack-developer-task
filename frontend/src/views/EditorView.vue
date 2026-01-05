<template>
	<div>
		<h1>Editors Page</h1>
		<p>Welcome {{ username }}</p>
	</div>
</template>

<script setup>
import { ref } from "vue"

const username = ref("")
</script>
