<script setup lang="ts">
import type { MeshStandardMaterial } from 'three'
import { Bounds } from '@tresjs/cientos'
import { DoubleSide } from 'three'
import Cactus from './models/Cactus.gen.vue'

const modelGroup = shallowRef()
const needleMaterial = shallowRef<MeshStandardMaterial>()
const needleSlotName = 'Igolki_Material_#2143937762_0'
const shadowMeshSlots = ['Cactus_Material_#2143937762_0', 'Igolki_Material_#2143937762_0'] as const

onUnmounted(() => needleMaterial.value?.dispose())

const { onBeforeRender } = useLoop()

onBeforeRender(({ delta }) => {
  if (modelGroup.value) {
    modelGroup.value.rotation.y += delta * 0.4
  }
})

function onModelReady({ materials }: { materials: { Material_2143937762: MeshStandardMaterial } }) {
  const material = materials.Material_2143937762
  material.side = DoubleSide
  material.transparent = false
  material.alphaTest = 0.5
  material.alphaToCoverage = true
  material.depthWrite = true
  material.normalScale.set(0.35, 0.35)
  material.aoMapIntensity = 0.6
  material.needsUpdate = true

  needleMaterial.value?.dispose()
  const needles = material.clone()
  needles.transparent = true
  needles.opacity = 0.8
  needles.alphaTest = 0.05
  needles.alphaToCoverage = false
  needles.depthWrite = false
  needles.normalScale.set(0.15, 0.15)
  needleMaterial.value = needles
}
</script>

<template>
  <Bounds
    clip
    use-mounted
    :offset="0.2"
  >
    <TresGroup ref="modelGroup">
      <Cactus @ready="onModelReady">
        <template
          v-for="slotName in shadowMeshSlots"
          :key="slotName"
          #[slotName]="{ node, material }"
        >
          <TresMesh
            :geometry="node.geometry"
            :material="slotName === needleSlotName ? (needleMaterial ?? material) : material"
            cast-shadow
            receive-shadow
          />
        </template>
      </Cactus>
    </TresGroup>
  </Bounds>
</template>
