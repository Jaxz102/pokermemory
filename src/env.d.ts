/// <reference types="vite-plus/client" />

// Lets plain `tsc` (TypeScript 7) and tsrs resolve `.vue` imports from `.ts` files.
// Full type checking inside `.vue` files is done by vue-tsc.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, unknown>
  export default component
}
