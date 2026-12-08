import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite-plus'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 8080
  },
  lint: {
    plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'vue'],
    ignorePatterns: ['dist/**'],
    options: {
      typeAware: true,
      typeCheck: true
    }
  },
  check: {
    // `vp check` = lint + type check. Formatting is opt-in: run `vp fmt` yourself.
    fmt: false
  }
})
