import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type ThemeType = 'light' | 'eye-care' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref<ThemeType>('dark')
  
  // 主题配置
  const themes = {
    light: {
      name: '浅色',
      '--bg-primary': '#ffffff',
      '--bg-secondary': '#f5f5f5',
      '--text-primary': '#303133',
      '--text-secondary': '#606266',
      '--border-color': '#dcdfe6',
      '--shadow': 'rgba(0, 0, 0, 0.1)'
    },
    'eye-care': {
      name: '护眼',
      '--bg-primary': '#f5f5dc',
      '--bg-secondary': '#e8e8d3',
      '--text-primary': '#2c3e50',
      '--text-secondary': '#5a6c7d',
      '--border-color': '#c4c4a0',
      '--shadow': 'rgba(0, 0, 0, 0.08)'
    },
    dark: {
      name: '深色',
      '--bg-primary': '#1a1a1a',
      '--bg-secondary': '#242424',
      '--text-primary': '#e5eaf3',
      '--text-secondary': '#a8abb2',
      '--border-color': '#4c4d4f',
      '--shadow': 'rgba(0, 0, 0, 0.3)'
    }
  }

  // 应用主题
  const applyTheme = (theme: ThemeType) => {
    currentTheme.value = theme
    const themeConfig = themes[theme]
    
    Object.entries(themeConfig).forEach(([key, value]) => {
      if (key !== 'name') {
        document.documentElement.style.setProperty(key, value)
      }
    })
    
    // 保存到 localStorage
    localStorage.setItem('theme', theme)
  }

  // 初始化主题
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') as ThemeType
    if (savedTheme && themes[savedTheme]) {
      applyTheme(savedTheme)
    } else {
      applyTheme('dark')
    }
  }

  return {
    currentTheme,
    themes,
    applyTheme,
    initTheme
  }
})

