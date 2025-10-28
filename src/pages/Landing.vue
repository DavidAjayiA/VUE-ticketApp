<template>
  <div class="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <Navbar />
    <section class="relative overflow-hidden">
      <div class="container py-12 flex flex-wrap items-center gap-6">
        <div class="flex-1">
          <h1 class="text-4xl font-bold">Coalition — Manage issues, fast</h1>
          <p class="mt-2 text-gray-600 dark:text-slate-300">Create, track and resolve tickets with a simple workflow.</p>
          <div class="mt-4">
            <router-link to="/auth/login" class="text-blue-600 mr-4">Login</router-link>
            <router-link to="/auth/signup" class="text-blue-600">Get Started</router-link>
          </div>
        </div>
        <div class="w-80 h-44 card rounded-2xl flex items-center justify-center">Feature Box</div>
      </div>
      <div class="absolute -left-16 -top-16 w-48 h-48 bg-indigo-200 rounded-full opacity-60"></div>
      <div class="absolute right-8 top-24 w-32 h-32 bg-yellow-200 rounded-full opacity-60"></div>
      <svg class="wave block w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0,40 C200,120 400,0 720,40 C1040,80 1240,10 1440,40 L1440,120 L0,120 Z" fill="#ffffff"/>
      </svg>
    </section>
    <Footer />
  </div>
</template>
<script lang="ts">
// import Navbar from '@/components/Navbar.vue'
import Navbar from '../components/Navbar.vue'

// import Footer from '@/components/Footer.vue'
import Footer from '../components/Footer.vue'

export default { components:{ Navbar, Footer } }
</script>
