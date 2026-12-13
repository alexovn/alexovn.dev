<script setup lang="ts">
import { UiButton, UiPanel, UiSeparator } from '@alexovn/vgui-vue'

const theme = defineModel<'olive' | 'slate'>('theme', { required: true })

const viewer = ref<'loading' | 'ready' | 'error'>('loading')

function onModelError() {
  viewer.value = 'error'
}

onErrorCaptured(() => {
  if (viewer.value !== 'error') {
    onModelError()
    return false
  }
})
</script>

<template>
  <main
    class="mx-auto grid min-h-svh w-full max-w-120 content-center p-4 md:max-w-232 md:p-6"
    aria-labelledby="plug-title"
  >
    <UiPanel>
      <header class="flex items-center justify-between gap-2 text-base">
        <span>alexovn.dev</span>

        <div class="flex items-center gap-2">
          <AppThemeSwitcher @set-theme="theme = $event" />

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

      <UiSeparator />

      <div class="grid gap-4 py-2 md:grid-cols-2">
        <div class="self-center flex flex-col gap-5">
          <h1 class="text-4xl leading-none lg:text-5xl">
            This site is <br>
            <span class="text-vgui-accent">under construction.</span>
          </h1>

          <div class="flex flex-col gap-2">
            <p class="text-base">
              I’m Nikita Aleksov — Software Engineer. This is a place where I'll share my projects and thoughts. Stay tuned for the changes!
            </p>

            <p>
              Want to drop me a line? Use <a
                class="underline hover:text-vgui-accent"
                href="mailto:dev@alexovn.dev"
              >my email</a>.
            </p>
          </div>
        </div>

        <div class="model-container relative aspect-[1.14] overflow-hidden">
          <ClientOnly>
            <div
              v-if="viewer !== 'error'"
              class="absolute inset-0"
            >
              <LazyModelWrapper
                aria-label="Potted cactus, interactive 3D view"
                aria-describedby="cactus-status"
                class="focus-visible:outline-1 focus-visible:-outline-offset-2 focus-visible:outline-vgui-accent"
                @ready="viewer = 'ready'"
                @error="onModelError"
              />
            </div>
          </ClientOnly>
        </div>
      </div>

      <UiSeparator />

      <footer class="text-sm text-center">
        Copyright © 2026-present <a
          class="underline hover:text-vgui-accent"
          href="https://github.com/alexovn"
          target="_blank"
        > Nikita Aleksov (alexovn) </a>
      </footer>
    </UiPanel>
  </main>
</template>

<style scoped>
.model-container {
  border: 1px solid;
  border-color: var(--vgui-dark) var(--vgui-light) var(--vgui-light) var(--vgui-dark);
  background:
    radial-gradient(ellipse at center, transparent 25%, var(--vgui-input)),
    linear-gradient(rgb(255 255 255 / 10%) 1px, transparent 1px) center / 20px 20px,
    linear-gradient(90deg, rgb(255 255 255 / 10%) 1px, transparent 1px) center / 20px 20px,
    color-mix(in srgb, var(--vgui-bg) 38%, var(--vgui-input));
}
</style>
