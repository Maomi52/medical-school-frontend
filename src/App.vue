<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="workspace">
      <router-view />
    </main>
  </div>
</template>
<script setup>
import AppSidebar from './components/layout/AppSidebar.vue'
</script>
