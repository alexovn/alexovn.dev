<script setup lang="ts">
const themeCookie = useCookie('theme', { default: () => 'olive' })

const theme = computed({
  get: () => themeCookie.value === 'slate' ? 'slate' : 'olive',
  set: (value: string) => {
    themeCookie.value = value === 'slate' ? 'slate' : 'olive'
  },
})

useHead(() => ({
  htmlAttrs: { 'data-vgui-theme': theme.value },
}))
</script>

<template>
  <div class="flex flex-col justify-between min-h-screen">
    <AppHeader @set-theme="theme = $event" />

    <main class="flex-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
