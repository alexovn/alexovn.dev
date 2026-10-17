import { PMREMGenerator, WebGLRenderer } from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function useModelEnvironment() {
  const { renderer, scene } = useTres()

  onMounted(() => {
    if (!(renderer instanceof WebGLRenderer)) {
      return
    }

    const room = new RoomEnvironment()
    const generator = new PMREMGenerator(renderer)
    const environment = generator.fromScene(room, 0.04)
    const previousEnvironment = scene.value.environment
    const previousIntensity = scene.value.environmentIntensity

    scene.value.environment = environment.texture
    scene.value.environmentIntensity = 0.5
    room.dispose()
    generator.dispose()

    onBeforeUnmount(() => {
      if (scene.value.environment === environment.texture) {
        scene.value.environment = previousEnvironment
        scene.value.environmentIntensity = previousIntensity
      }
      environment.dispose()
    })
  })
}
