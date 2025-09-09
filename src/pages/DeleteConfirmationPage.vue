<template>
	<div>Are you sure you want to delete? {{id}}</div>
	<button @click="removePlayer(id)">Yes</button>
	<button @click="cancel">Cancel</button>
</template>

<script setup>
	import { useRouter } from 'vue-router'
	import { usePlayerStore } from '/src/stores/store.js'
	const router = useRouter();
	const playerStore = usePlayerStore();
	defineProps(['id'])

	function removePlayer(id) {
		playerStore.removePlayer(id);
		router.push('/players')
	}

	function cancel() {
		router.push('/players')
	}
</script>