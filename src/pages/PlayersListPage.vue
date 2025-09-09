<template>
	<div>
		<h1>Players list</h1>
		<router-link to="/players/new">Add</router-link>
		<div v-if="playerStore.loading">Loading ...</div>
		<ul v-else>
			<li v-for="player in playerStore.players">
				<span v-html="player.name"></span>
				<router-link :to="`/players/${player.id}/delete`">Delete</router-link>
			</li>
		</ul>
		<!-- Load more button -->
	    <button
	      v-if="playerStore.hasMore"
	      @click="playerStore.fetchPlayers({ 
		    offset: playerStore.players.length, 
		    limit: 5 
		  })"
	      :disabled="playerStore.loading"
	    >
	      {{ playerStore.loading ? 'Loading...' : 'Load more' }}
	    </button>
	</div>
</template>

<script setup>
	import { onMounted } from 'vue'
  	import { usePlayerStore } from '/src/stores/store.js'

  	const playerStore = usePlayerStore();

	onMounted(() => {
		if (playerStore.players.length === 0) { // ✅ only fetch if empty
		    playerStore.fetchPlayers()
		}
	})
</script>