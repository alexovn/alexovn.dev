<script setup lang="ts">
import type { Mesh, MeshStandardMaterial } from 'three'
import { Bounds } from '@tresjs/cientos'
import { DoubleSide, Group } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const { autoRotate = true } = defineProps<{ autoRotate?: boolean }>()
const emit = defineEmits<{ ready: [ready: boolean], error: [] }>()

useModelEnvironment()

const { state } = useLoader(GLTFLoader, '/models/cactus.glb', {
  asyncOptions: { onError: () => emit('error') },
})
const bounds = shallowRef<InstanceType<typeof Bounds>>()
const model = shallowRef<Group>()

const { onBeforeRender, onRender } = useLoop()
let revealAfterRender = false

onRender(() => {
  if (revealAfterRender) {
    revealAfterRender = false
    emit('ready', true)
  }
})

onBeforeRender(({ delta }) => {
  if (autoRotate && model.value) {
    model.value.rotation.y += delta * 0.12
  }
})

watch(state, (gltf, _, onCleanup) => {
  emit('ready', false)
  revealAfterRender = false
  model.value = undefined
  if (!gltf) {
    return
  }

  const sourceScene = gltf.scene
  sourceScene.updateMatrixWorld(true)
  function cloneMesh(name: string) {
    const source = sourceScene.getObjectByName(name) as Mesh
    const mesh = source.clone()
    mesh.applyMatrix4(source.parent!.matrixWorld)
    mesh.castShadow = true
    mesh.receiveShadow = true
    return mesh
  }

  const scene = new Group()
  const body = cloneMesh('Cactus_Material_#2143937762_0')
  const needles = cloneMesh('Igolki_Material_#2143937762_0')
  scene.add(body, needles)

  const material = (body.material as MeshStandardMaterial).clone()
  material.side = DoubleSide
  material.transparent = false
  material.alphaTest = 0.5
  material.alphaToCoverage = true
  material.depthWrite = true
  material.roughness = 0.75

  const needleMaterial = material.clone()
  needleMaterial.transparent = true
  needleMaterial.alphaTest = 0.05
  needleMaterial.alphaToCoverage = false
  needleMaterial.depthWrite = false
  needleMaterial.normalScale.set(0.25, 0.25)
  needleMaterial.roughness = 0.9

  body.material = material
  needles.material = needleMaterial

  onCleanup(() => {
    material.dispose()
    needleMaterial.dispose()
  })

  model.value = scene
  nextTick(() => {
    const framing = bounds.value?.instance
    framing?.lookAt(scene)
    // Finish initial framing before revealing the scene.
    framing?.animate(1)
  })
}, { immediate: true })
</script>

<template>
  <Bounds
    ref="bounds"
    clip
    @end="revealAfterRender = true"
  >
    <primitive
      v-if="model"
      :object="model"
      :dispose="null"
    />
  </Bounds>
</template>
