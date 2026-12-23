<p align="center">
  <img src="https://raw.githubusercontent.com/fumeapp/tailvue/main/media/logo.png" width="300" alt="tailvue">
  <br />
  Vue components built for Vue3 powered by Uno CSS or tailwindcss
</p>

## 🚀 Features
- 🌔 All components and classes include dark-mode support
- 🔌 Programmatic toasts
<p align="center">
  <img src="https://raw.githubusercontent.com/fumeapp/tailvue/main/media/toast-demo.gif" width="500" alt="toasts">
</p>

```ts
$toast.show('this is a test');
```

<p align="center">
  <img src="https://raw.githubusercontent.com/fumeapp/tailvue/main/media/toast-singleaction.gif" width="500" alt="toasts-single-action">
</p>

```ts
$toast.show({
  type: 'danger',
  message: 'single action toast',
  timeout: 6,
  primary: {
    label: 'UNDO',
    action: () => $toast.show('you clicked UNDO')
  }
})
```

- 🔌 Programmatic modals
<p align="center">
  <img src="https://raw.githubusercontent.com/fumeapp/tailvue/main/media/modal-demo.gif" width="500" alt="modals">
</p>

```ts
$modal.show({
  type: 'danger',
  title: 'This is the title property',
  body: 'This is the body property.',
  primary: {
    label: 'Primary Action',
    theme: 'red',
    action: () => $toast.show('Primary Button clicked'),
  },
  secondary: {
    label: 'Secondary Action',
    theme: 'white',
    action: () => $toast.show('Clicked Secondary'),
  },
})
```

- 🎪 Interactive playground! - just run `yarn; yarn dev`
  Development builds require Node.js 20.19.x or Node.js 22.12 and newer.
<p align="center">
  <img src="https://raw.githubusercontent.com/fumeapp/tailvue/main/media/playground.png" alt="playground">
</p>

- ✨ Tons of other components that will be documented shortly!


## Installation

### Nuxt 4

The Nuxt module supports Nuxt 4.7.1 and later in the 4.x series, Vue 3.5+, and Tailvue 1.x. Nuxt 3 is not supported by this version. Use Node.js 22.22.3+, 24.15.0+, or 26+ (within the respective supported major versions).

Install both the module and Tailvue:

```bash
pnpm add tailvue @tailvue/nuxt
```

Add the module to `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['@tailvue/nuxt'],
})
```

The module registers `PushButton` and `ModalBase` globally and provides `$toast` and `$modal` via `useNuxtApp()`:

```vue
<script setup lang="ts">
const { $toast, $modal } = useNuxtApp()
</script>

<template>
  <PushButton @click="$toast.success('Saved')">Save</PushButton>
  <PushButton @click="$modal.show({ title: 'Hello' })">Open modal</PushButton>
</template>
```

Call toast and modal methods in the browser, for example in an event handler or `onMounted`. They require the DOM and throw a descriptive error if called during server rendering.

Tailvue uses utility classes, so configure your CSS framework to scan the installed `tailvue/dist/tailvue.es.js` file. With Tailwind CSS 4, add an `@source` directive to your CSS, using a path relative to that CSS file:

```css
@import "tailwindcss";
@source "../../node_modules/tailvue/dist/tailvue.es.js";
```

For example, this path works for a CSS file in `app/assets/` when `node_modules` is at the project root. See the [Nuxt playground](packages/nuxt/playground) for a complete working configuration.

To develop and test the module in this repository, install with `pnpm install`, build the library with `pnpm build`, and run `pnpm --filter @tailvue/nuxt test` and `pnpm --filter @tailvue/nuxt typecheck`. The browser tests require a Playwright Chromium installation (`pnpm --filter @tailvue/nuxt exec playwright-core install chromium`); alternatively set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an installed Chromium-compatible browser.

### Vue3
```bash
yarn add tailvue
```

```ts
import { useToast, useModal } from 'tailvue'
const $toast = useToast()
const $modal = useModal()
```

### Icons
* All Icons are brought in via the [Iconify Vue Component](https://docs.iconify.design/icon-components/vue/)
```bash
yarn add --dev @iconify/vue
```

### UnoCSS
* Install [UnoCSS](https://unocss.dev/)
* No include is needed for uno, we have added @unocss/include to our generated files

### tailwindcss
* Install [tailwindcss](https://tailwindcss.com/)
* Add the following to your `tailwind.config.js`
```js
module.exports = {
  content: [
    ...
      "node_modules/tailvue/dist/tailvue.es.js",
  ],
}
```
