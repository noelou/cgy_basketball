<template>
	<form @submit.prevent="submit">
	    <div>
	      <label for="player-name">Name</label>
	      <input id="player-name" type="text" v-model="playerName"/>
	    </div>
	    <div>
	      <button>Submit</button>
	    </div>
	  </form>
</template>

<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { usePlayerStore } from '/src/stores/store.js'

  const playerName = ref('');
  const router = useRouter();
  const playerStore = usePlayerStore();

  function submit() {
    if (playerName.value !== '') {
      playerStore.addPlayer({
        name: playerName.value
      })

      playerName.value = '';
      router.push('/players')
    }
  }
</script>