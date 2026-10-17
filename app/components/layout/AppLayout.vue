<script setup lang="ts">

</script>

<template>
  <div class="flex flex-col justify-between min-h-screen">
    <AppHeader />

    <main class="flex-1">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </main>

    <AppFooter />
  </div>
</template>
