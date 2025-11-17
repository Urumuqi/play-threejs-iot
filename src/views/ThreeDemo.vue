<template>
  <div class="three-demo-container">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <el-button @click="goBack" :icon="ArrowLeft" circle />
          <h2 class="title">Three.js 演示</h2>
          <div class="header-actions">
            <el-button @click="resetCamera" type="primary">重置视角</el-button>
          </div>
        </div>
      </el-header>

      <el-main class="main-content">
        <div class="demo-wrapper">
          <div ref="canvasContainer" class="canvas-container"></div>
          
          <el-card class="control-panel">
            <template #header>
              <div class="card-header">
                <span>控制面板</span>
              </div>
            </template>
            <div class="controls">
              <el-form label-width="100px">
                <el-form-item label="旋转速度">
                  <el-slider
                    v-model="rotationSpeed"
                    :min="0"
                    :max="2"
                    :step="0.1"
                    show-input
                  />
                </el-form-item>
                <el-form-item label="自动旋转">
                  <el-switch v-model="autoRotate" />
                </el-form-item>
                <el-form-item label="显示网格">
                  <el-switch v-model="showGrid" @change="toggleGrid" />
                </el-form-item>
                <el-form-item label="显示坐标轴">
                  <el-switch v-model="showAxes" @change="toggleAxes" />
                </el-form-item>
              </el-form>
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const router = useRouter()
const canvasContainer = ref<HTMLDivElement | null>(null)

// Three.js 相关变量
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let renderer: THREE.WebGLRenderer | null = null
let cube: THREE.Mesh | null = null
let gridHelper: THREE.GridHelper | null = null
let axesHelper: THREE.AxesHelper | null = null
let animationId: number | null = null

// 控制参数
const rotationSpeed = ref(0.5)
const autoRotate = ref(true)
const showGrid = ref(true)
const showAxes = ref(true)

// 初始化 Three.js 场景
const initThree = () => {
  if (!canvasContainer.value) return

  // 创建场景
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x1a1a1a)

  // 创建相机
  const width = canvasContainer.value.clientWidth
  const height = canvasContainer.value.clientHeight
  camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
  camera.position.set(5, 5, 5)
  camera.lookAt(0, 0, 0)

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(window.devicePixelRatio)
  canvasContainer.value.appendChild(renderer.domElement)

  // 添加光源
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(5, 10, 5)
  scene.add(directionalLight)

  // 创建几何体
  const geometry = new THREE.BoxGeometry(2, 2, 2)
  const material = new THREE.MeshStandardMaterial({
    color: 0x409eff,
    metalness: 0.7,
    roughness: 0.3
  })
  cube = new THREE.Mesh(geometry, material)
  scene.add(cube)

  // 添加网格辅助线
  gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222)
  scene.add(gridHelper)

  // 添加坐标轴辅助线
  axesHelper = new THREE.AxesHelper(5)
  scene.add(axesHelper)

  // 添加轨道控制器
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05

  // 动画循环
  const animate = () => {
    animationId = requestAnimationFrame(animate)

    if (autoRotate.value && cube) {
      cube.rotation.x += rotationSpeed.value * 0.01
      cube.rotation.y += rotationSpeed.value * 0.01
    }

    controls.update()
    renderer?.render(scene!, camera!)
  }

  animate()

  // 窗口大小调整
  const handleResize = () => {
    if (!canvasContainer.value || !camera || !renderer) return
    const width = canvasContainer.value.clientWidth
    const height = canvasContainer.value.clientHeight
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  }

  window.addEventListener('resize', handleResize)
}

// 切换网格显示
const toggleGrid = (value: boolean) => {
  if (gridHelper) {
    gridHelper.visible = value
  }
}

// 切换坐标轴显示
const toggleAxes = (value: boolean) => {
  if (axesHelper) {
    axesHelper.visible = value
  }
}

// 重置相机
const resetCamera = () => {
  if (camera) {
    camera.position.set(5, 5, 5)
    camera.lookAt(0, 0, 0)
  }
}

// 返回首页
const goBack = () => {
  router.push('/')
}

// 清理资源
const cleanup = () => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (renderer && canvasContainer.value) {
    canvasContainer.value.removeChild(renderer.domElement)
    renderer.dispose()
  }
  scene = null
  camera = null
  renderer = null
  cube = null
  gridHelper = null
  axesHelper = null
}

onMounted(() => {
  initThree()
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped lang="scss">
.three-demo-container {
  min-height: 100vh;
  background-color: var(--bg-primary);
}

.header {
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: 0;
  height: 64px !important;
  display: flex;
  align-items: center;

  .header-content {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;

    .title {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
      flex: 1;
    }
  }
}

.main-content {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.demo-wrapper {
  display: flex;
  gap: 20px;
  height: calc(100vh - 120px);

  .canvas-container {
    flex: 1;
    background-color: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    overflow: hidden;
    min-height: 600px;
  }

  .control-panel {
    width: 320px;
    background-color: var(--bg-secondary);
    border: 1px solid var(--border-color);
    height: fit-content;

    :deep(.el-card__header) {
      background-color: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 20px;
    }

    :deep(.el-card__body) {
      padding: 20px;
    }
  }
}

.card-header {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.controls {
  :deep(.el-form-item__label) {
    color: var(--text-primary);
  }
}

@media (max-width: 768px) {
  .demo-wrapper {
    flex-direction: column;
    height: auto;

    .canvas-container {
      height: 500px;
    }

    .control-panel {
      width: 100%;
    }
  }
}
</style>

