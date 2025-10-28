<template>
  <div class="container max-w-xl mx-auto mt-8 card p-6">
    <h2 class="text-xl font-semibold mb-4">Login</h2>
    <form @submit.prevent="onSubmit" class="space-y-4">
      <div><label class="block text-sm">Email<input v-model="email" type="email" class="mt-1 w-full border rounded p-2" required/></label></div>
      <div class="relative"><label class="block text-sm">Password<input v-model="password" type="password" class="mt-1 w-full border rounded p-2 pr-10" required/></label></div>
      <div class="flex items-center gap-3"><button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">Login</button><router-link to="/auth/signup" class="text-sm text-blue-600">Create account</router-link></div>
    </form>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from 'vue'
// import { setSession } from '@/utils/session'
import { setSession } from '../../utils/session'

export default defineComponent({
  setup(){
    const email = ref(''), password = ref('')
    function onSubmit(){ if(!email.value||!password.value){ alert('Email and password required'); return } setSession({ token: 'mock_'+btoa(email.value+'|'+Date.now()), email: email.value }); (window as any).location.href = '/dashboard' }
    return { email, password, onSubmit }
  }
})
</script>
