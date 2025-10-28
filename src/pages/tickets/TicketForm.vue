<template>
  <div class="container max-w-3xl mx-auto mt-6">
    <div class="card p-6">
      <h2 class="text-xl font-semibold mb-4">{{ ticket ? 'Edit Ticket' : 'New Ticket' }}</h2>
      <form @submit.prevent="onSubmit" class="space-y-4">
        <div><label class="block">Title<input v-model="form.title" class="mt-1 w-full border rounded p-2" required/></label></div>
        <div><label class="block">Status<select v-model="form.status" class="mt-1 w-full border rounded p-2"><option value="open">open</option><option value="in_progress">in_progress</option><option value="closed">closed</option></select></label></div>
        <div><label class="block">Description<textarea v-model="form.description" class="mt-1 w-full border rounded p-2" maxlength="1000"></textarea></label></div>
        <div class="flex items-center gap-3"><button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">{{ ticket ? 'Update' : 'Create' }}</button><router-link to="/tickets" class="px-3 py-2 border rounded">Cancel</router-link></div>
      </form>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
// import { api } from '@/api/tickets'
import { api } from '../../api/tickets'

import { useRoute, useRouter } from 'vue-router'
export default defineComponent({
  setup(){
    const route = useRoute(); const router = useRouter()
    const ticket = ref<any|null>(null)
    const form = ref({ title:'', status:'open', description:'' })
    onMounted(async ()=>{ if(route.params.id){ const list = await api.list(); ticket.value = list.find((t:any)=>t.id===route.params.id); if(ticket.value) form.value = { ...ticket.value } } })
    async function onSubmit(){ try{ if(ticket.value) await api.update(ticket.value.id, form.value); else await api.create(form.value); router.push('/tickets') }catch(e:any){ alert(e.message) } }
    return { ticket, form, onSubmit }
  }
})
</script>
