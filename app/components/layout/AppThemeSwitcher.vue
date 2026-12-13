<script setup lang="ts">
import type { UiMenuItem } from '@alexovn/vgui-vue'
import { UiButton, UiDropdownMenu } from '@alexovn/vgui-vue'

const emit = defineEmits<{
  setTheme: [value: 'olive' | 'slate']
}>()

const themes: UiMenuItem[] = [
  { id: 'olive', label: 'Olive green' },
  { id: 'slate', label: 'Slate gray' },
]

function setTheme(item: UiMenuItem) {
  if (item.id === 'olive' || item.id === 'slate') {
    emit('setTheme', item.id)
  }
}
</script>

<template>
  <UiDropdownMenu
    :items="themes"
    @select="setTheme"
  >
    <template #trigger>
      <UiButton
        square
        aria-label="Change theme"
        class="flex items-center justify-center"
      >
        <Icon
          class="size-6"
          name="pixel:themes"
          aria-hidden="true"
        />
      </UiButton>
    </template>
  </UiDropdownMenu>
</template>
