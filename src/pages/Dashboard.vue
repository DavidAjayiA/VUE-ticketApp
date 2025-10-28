<template>
  <div class="container max-w-6xl mx-auto mt-6">
    <div class="flex items-center justify-between"><h2 class="text-2xl font-semibold">Dashboard</h2><div><router-link to="/tickets" class="px-3 py-2 bg-blue-600 text-white rounded">Manage Tickets</router-link> <a href="/auth/login" class="px-3 py-2 ml-2 rounded border">Logout</a></div></div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"><div class="card"><h3 class="text-sm text-gray-500">Total</h3><p class="text-2xl">{{ tickets.length }}</p></div><div class="card"><h3 class="text-sm text-gray-500">Open</h3><p class="text-2xl">{{ openCount }}</p></div><div class="card"><h3 class="text-sm text-gray-500">Resolved</h3><p class="text-2xl">{{ closedCount }}</p></div></div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, computed, onMounted } from 'vue'
// import { api } from '@/api/tickets' 
import { api } from '../api/tickets'


export default defineComponent({
  setup(){
    const tickets = ref<any[]>([])
    async function load(){ tickets.value = await api.list() }
    onMounted(()=>load())
    const openCount = computed(()=>tickets.value.filter(t=>t.status==='open').length)
    const closedCount = computed(()=>tickets.value.filter(t=>t.status==='closed').length)
    return { tickets, openCount, closedCount }
  }
})
</script>
