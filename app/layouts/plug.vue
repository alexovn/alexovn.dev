<script setup lang="ts">
const themeCookie = useCookie('theme', { default: () => 'olive' })

const theme = computed({
  get: () => themeCookie.value === 'slate' ? 'slate' : 'olive',
  set: (value: 'olive' | 'slate') => {
    themeCookie.value = value
  },
})

useHead(() => ({
  htmlAttrs: { 'data-vgui-theme': theme.value },
}))
</script>

<template>
  <AppPlug v-model:theme="theme" />
</template>
