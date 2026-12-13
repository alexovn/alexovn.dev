<script setup lang="ts">
import { UiButton } from '@alexovn/vgui-vue'

const emit = defineEmits<{
  setTheme: [value: string]
}>()
</script>

<template>
  <header class="flex items-center justify-between">
    <nav class="flex items-center gap-2">
      <UiButton as-child>
        <NuxtLink to="/">
          Main
        </NuxtLink>
      </UiButton>

      <UiButton as-child>
        <NuxtLink to="/projects">
          Projects
        </NuxtLink>
      </UiButton>

      <UiButton as-child>
        <NuxtLink to="/about">
          About
        </NuxtLink>
      </UiButton>

      <UiButton as-child>
        <NuxtLink to="/contacts">
          Contacts
        </NuxtLink>
      </UiButton>
    </nav>

    <div class="flex items-center gap-2">
      <AppThemeSwitcher @set-theme="emit('setTheme', $event)" />

      <UiButton
        to="https://github.com/alexovn"
        square
        target="_blank"
        class="flex items-center justify-center"
      >
        <Icon
          class="size-6"
          name="pixel:github"
        />
      </UiButton>
    </div>
  </header>
</template>
