<template>
  <div class="index-container">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <h1 class="title">Vue3 + Element Plus + Three.js</h1>
          <div class="header-actions">
            <el-select
              v-model="currentTheme"
              @change="handleThemeChange"
              class="theme-selector"
              size="default"
            >
              <el-option
                v-for="(theme, key) in themeOptions"
                :key="key"
                :label="theme.name"
                :value="key"
              />
            </el-select>
          </div>
        </div>
      </el-header>

      <el-main class="main-content">
        <div class="welcome-section">
          <el-card class="welcome-card">
            <template #header>
              <div class="card-header">
                <span>欢迎使用</span>
              </div>
            </template>
            <div class="welcome-content">
              <p class="description">
                这是一个基于 Vue3 + Element Plus + Three.js 的实践项目
              </p>
              <div class="features">
                <el-row :gutter="20">
                  <el-col :xs="24" :sm="12" :md="8">
                    <div class="feature-item">
                      <el-icon :size="40" color="#409eff">
                        <Document />
                      </el-icon>
                      <h3>Vue 3</h3>
                      <p>使用 Composition API 和 TypeScript</p>
                    </div>
                  </el-col>
                  <el-col :xs="24" :sm="12" :md="8">
                    <div class="feature-item">
                      <el-icon :size="40" color="#67c23a">
                        <Box />
                      </el-icon>
                      <h3>Element Plus</h3>
                      <p>丰富的 UI 组件库</p>
                    </div>
                  </el-col>
                  <el-col :xs="24" :sm="12" :md="8">
                    <div class="feature-item">
                      <el-icon :size="40" color="#e6a23c">
                        <View />
                      </el-icon>
                      <h3>Three.js</h3>
                      <p>强大的 3D 图形库</p>
                    </div>
                  </el-col>
                </el-row>
              </div>
            </div>
          </el-card>

          <el-card class="action-card">
            <template #header>
              <div class="card-header">
                <span>快速开始</span>
              </div>
            </template>
            <div class="action-content">
              <el-button type="primary" size="large" @click="goToThreeDemo">
                <el-icon><View /></el-icon>
                查看 Three.js 演示
              </el-button>
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore, type ThemeType } from '../stores/theme'
import { Document, Box, View } from '@element-plus/icons-vue'

const router = useRouter()
const themeStore = useThemeStore()

const currentTheme = ref<ThemeType>(themeStore.currentTheme)

const themeOptions = computed(() => themeStore.themes)

const handleThemeChange = (theme: ThemeType) => {
  themeStore.applyTheme(theme)
}

const goToThreeDemo = () => {
  router.push('/three-demo')
}

onMounted(() => {
  themeStore.initTheme()
  currentTheme.value = themeStore.currentTheme
})
</script>

<style scoped lang="scss">
.index-container {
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
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .theme-selector {
      width: 120px;
    }
  }
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.welcome-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.welcome-card,
.action-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  box-shadow: 0 2px 12px var(--shadow);

  :deep(.el-card__header) {
    background-color: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color);
    padding: 16px 20px;
  }

  :deep(.el-card__body) {
    padding: 24px;
  }
}

.card-header {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.welcome-content {
  .description {
    font-size: 16px;
    color: var(--text-secondary);
    margin-bottom: 32px;
    text-align: center;
  }

  .features {
    margin-top: 32px;

    .feature-item {
      text-align: center;
      padding: 20px;
      transition: transform 0.3s ease;

      &:hover {
        transform: translateY(-5px);
      }

      h3 {
        margin: 16px 0 8px;
        color: var(--text-primary);
        font-size: 18px;
      }

      p {
        color: var(--text-secondary);
        font-size: 14px;
        margin: 0;
      }
    }
  }
}

.action-content {
  text-align: center;
  padding: 20px 0;
}
</style>

