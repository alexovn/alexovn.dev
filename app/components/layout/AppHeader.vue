<script setup lang="ts">

</script>

<template>
  <header class="flex items-center justify-between">
    <nav>
      <NuxtLink to="/">
        Main
      </NuxtLink>
      <NuxtLink to="/about">
        About
      </NuxtLink>
      <NuxtLink to="/contacts">
        Contacts
      </NuxtLink>
      <NuxtLink to="/projects">
        Projects
      </NuxtLink>
    </nav>

    <UColorModeSwitch />
  </header>
</template>
