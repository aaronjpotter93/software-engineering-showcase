<script setup lang="ts">
import { RouterView } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <div class="d-flex min-vh-100 bg-light">
    <Sidebar />
    <main class="flex-fill" style="margin-left: 0;">
      <RouterView />
    </main>
  </div>
</template>

<style>
@media (min-width: 992px) {
  main {
    margin-left: 18rem !important;
  }
}
</style>
