<template>
  <button @click="toggle" class="p-2 rounded-full border border-gray-300 dark:border-gray-700">
    <span v-if="isDark">☀️</span>
    <span v-else>🌙</span>
  </button>
</template>
<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
export default defineComponent({
  setup(){
    const isDark = ref(false)
    onMounted(()=>{
      const stored = localStorage.getItem('theme') || 'light'
      isDark.value = stored === 'dark'
      if(isDark.value) document.documentElement.classList.add('dark')
    })
    function toggle(){ isDark.value = !isDark.value; document.documentElement.classList.toggle('dark', isDark.value); localStorage.setItem('theme', isDark.value ? 'dark' : 'light') }
    return { isDark, toggle }
  }
})
</script>
