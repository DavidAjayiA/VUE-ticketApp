<template>
  <header class="container flex items-center justify-between py-4">
    <div class="flex items-center gap-4">
      <a href="/" class="text-xl font-bold">Coalition</a>
    </div>
    <nav class="flex items-center gap-4">
      <router-link to="/" class="text-sm">Home</router-link>
      <router-link to="/dashboard" class="text-sm">Dashboard</router-link>
      <router-link to="/tickets" class="text-sm">Tickets</router-link>
      <ThemeToggle />
      <button v-if="session" @click="logout" class="ml-2 px-3 py-2 rounded border">Logout</button>
    </nav>
  </header>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'
import { getSession, clearSession } from '../utils/session'
import { useRouter } from 'vue-router'
export default defineComponent({
  components:{ ThemeToggle },
  setup(){
    const session = ref(getSession())
    const router = useRouter()
    function logout(){ clearSession(); session.value=null; router.push('/auth/login') }
    return { session, logout }
  }
})
</script>
