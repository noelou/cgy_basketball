<template>
  <div id="page">
    <nav>
      <ul>
        <li>
          <router-link :to="`/`">Home</router-link>
        </li>
        <li>
          <router-link :to="`/players`">Players</router-link>
        </li>
        <li>
          <button @click="logout">Logout</button>
        </li>
      </ul>
    </nav>

    <router-view></router-view>
  </div>
  
</template>

<script setup>
  import { useRouter } from 'vue-router'
  import { useSessionStore } from '@/stores/session.js'

  const router = useRouter()
  const session = useSessionStore()

  async function logout() {
    // Logout
    await session.logout();
    router.push('/login')
  }
</script>