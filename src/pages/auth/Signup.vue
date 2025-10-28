<template>
  <div class="container max-w-xl mx-auto mt-8 card p-6">
    <h2 class="text-xl font-semibold mb-4">Signup</h2>
    <form @submit.prevent="onSubmit" class="space-y-4">
      <div><label class="block text-sm">Email<input v-model="email" type="email" class="mt-1 w-full border rounded p-2" required/></label></div>
      <div class="relative"><label class="block text-sm">Password<input v-model="password" type="password" id="pwd" class="mt-1 w-full border rounded p-2 pr-10" required minlength="6"/></label></div>
      <div class="flex items-center gap-3"><button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">Create account</button><router-link to="/auth/login" class="text-sm text-blue-600">Already have an account?</router-link></div>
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
    function onSubmit(){ if(!email.value||!password.value){ alert('Email and password required'); return } if(password.value.length<6){ alert('Password must be at least 6 chars'); return } setSession({ token: 'mock_'+btoa(email.value+'|'+Date.now()), email: email.value }); (window as any).location.href = '/dashboard' }
    return { email, password, onSubmit }
  }
})
</script>
