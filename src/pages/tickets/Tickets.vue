<template>
  <div class="container max-w-4xl mx-auto mt-6">
    <div class="flex justify-between items-center">
      <h2 class="text-xl font-semibold">Tickets</h2>
      <router-link to="/tickets/new" class="px-3 py-2 bg-blue-600 text-white rounded">New Ticket</router-link>
    </div>

    <div class="mt-4 grid gap-4">
      <div v-if="tickets.length===0" class="card">No tickets yet</div>
      <div v-for="t in tickets" :key="t.id" class="card flex justify-between items-center">
        <div>
          <div class="font-semibold">{{ t.title }}</div>
          <div class="text-sm text-gray-500 dark:text-slate-300">{{ t.description || '—' }}</div>
        </div>
        <div class="flex items-center gap-2">
          <span :class="statusClass(t.status)">{{ t.status }}</span>
          <router-link :to="`/tickets/${t.id}/edit`" class="text-sm text-blue-600">Edit</router-link>
          <button @click="remove(t.id)" class="text-sm text-red-600">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
// import { api } from '@/api/tickets'
import { api } from '../../api/tickets'
export default defineComponent({
  setup(){
    const tickets = ref<any[]>([])
    async function load(){ tickets.value = await api.list() }
    onMounted(()=>load())
    async function remove(id:string){ if(!confirm('Delete this ticket?')) return; await api.remove(id); load() }
    function statusClass(s:string){ if(s==='open') return 'status-open'; if(s==='in_progress') return 'status-in_progress'; return 'status-closed' }
    return { tickets, remove, statusClass }
  }
})
</script>
