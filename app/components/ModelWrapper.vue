<script setup lang="ts">
import { DirectionalLight, SpotLight } from 'three'

const isSceneReady = ref(false)

const modelSpotlight = new SpotLight('#fff5e6', 180000)
modelSpotlight.position.set(-180, 360, 400)
modelSpotlight.target.position.set(0, 130, 0)
modelSpotlight.angle = Math.PI / 5
modelSpotlight.penumbra = 0.8

const keyLight = new DirectionalLight('#fff1db', 3)
keyLight.position.set(250, 360, 250)
keyLight.castShadow = true
keyLight.shadow.mapSize.set(2048, 2048)
keyLight.shadow.normalBias = 0.6
keyLight.shadow.bias = -0.0001
Object.assign(keyLight.shadow.camera, {
  left: -320,
  right: 320,
  top: 320,
  bottom: -320,
  near: 1,
})
keyLight.shadow.camera.updateProjectionMatrix()
onBeforeUnmount(() => keyLight.dispose())
</script>

<template>
  <TresCanvas
    alpha
    shadows
    :dpr="[1, 2]"
    :clear-alpha="0"
    :style="{ opacity: isSceneReady ? 1 : 0, pointerEvents: isSceneReady ? 'auto' : 'none' }"
  >
    <TresPerspectiveCamera :position="[0, 300, 500]" />
    <OrbitControls
      :enable-zoom="false"
      make-default
    />

    <ModelRoot @ready="isSceneReady = $event" />

    <primitive :object="modelSpotlight.target" />
    <primitive :object="modelSpotlight" />

    <ContactShadows
      :position="[0, -0.35, 0]"
      :scale="200"
      :far="100"
      :opacity="0.5"
      :blur="5"
    />

    <primitive :object="keyLight" />

    <TresDirectionalLight
      :args="['#dceaff', 0.35]"
      :position="[-250, 200, -100]"
    />
  </TresCanvas>
</template>
