<script setup lang="ts">
const { $toast, $modal } = useNuxtApp()
</script>

<template>
  <main>
    <h1>Tailvue Nuxt 4 playground</h1>
    <PushButton @click="$toast.show({ message: 'Hello from Tailvue', timeout: 0, icon: false })">Show toast</PushButton>
    <PushButton @click="$modal.show({ title: 'Tailvue modal', body: 'Hello from Nuxt' })">Show modal</PushButton>
  </main>
</template>
