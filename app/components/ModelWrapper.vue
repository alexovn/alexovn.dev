<script setup lang="ts">
import { OrbitControls } from '@tresjs/cientos'
import { ACESFilmicToneMapping, PCFShadowMap, SpotLight, Vector2 } from 'three'

const modelSpotlight = new SpotLight('#fff5e6', 350000)
modelSpotlight.position.set(-180, 360, 400)
modelSpotlight.target.position.set(0, 130, 0)
modelSpotlight.angle = Math.PI / 5
modelSpotlight.penumbra = 0.8

const keyLightShadowProps = {
  'shadow-mapSize': new Vector2(2048, 2048),
  'shadow-normalBias': 0.3,
}
</script>

<template>
  <TresCanvas
    alpha
    antialias
    shadows
    :shadow-map-type="PCFShadowMap"
    :tone-mapping="ACESFilmicToneMapping"
    :clear-alpha="0"
  >
    <TresPerspectiveCamera :position="[0, 300, 500]" />
    <OrbitControls
      :enable-zoom="false"
      make-default
    />

    <ModelRoot />

    <primitive :object="modelSpotlight.target" />
    <primitive :object="modelSpotlight" />

    <TresHemisphereLight :args="['#e4efff', '#84715b', 1.3]" />
    <TresDirectionalLight
      v-bind="keyLightShadowProps"
      :args="['#fff1db', 3]"
      :position="[200, 500, 250]"
      cast-shadow
      :shadow-camera-left="-320"
      :shadow-camera-right="320"
      :shadow-camera-top="320"
      :shadow-camera-bottom="-320"
      :shadow-camera-near="1"
      :shadow-camera-far="1000"
      :shadow-bias="-0.0001"
      :shadow-radius="4"
    />
    <TresDirectionalLight
      :args="['#dceaff', 1.1]"
      :position="[-250, 200, -100]"
    />

    <TresMesh
      :rotation="[-Math.PI / 2, 0, 0]"
      :position="[0, -0.5, 0]"
      receive-shadow
    >
      <TresPlaneGeometry :args="[1200, 1200]" />
      <TresShadowMaterial
        transparent
        :opacity="0.3"
        :depth-write="false"
      />
    </TresMesh>
  </TresCanvas>
</template>
