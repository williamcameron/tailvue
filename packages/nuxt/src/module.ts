import { addPlugin, addTypeTemplate, createResolver, defineNuxtModule } from '@nuxt/kit'
import type { NuxtModule } from '@nuxt/schema'

export interface ModuleOptions {}

const tailvueModule: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@tailvue/nuxt',
    configKey: 'tailvue',
    compatibility: { nuxt: '^4.7.1' },
  },
  setup () {
    const { resolve } = createResolver(import.meta.url)
    addPlugin(resolve('./runtime/plugin'))
    addTypeTemplate({
      filename: 'types/tailvue.d.ts',
      getContents: () => `import type { TailvueModal, TailvueToast } from 'tailvue'
declare module '#app' {
  interface NuxtApp { $toast: TailvueToast; $modal: TailvueModal }
}
declare module 'vue' {
  interface ComponentCustomProperties { $toast: TailvueToast; $modal: TailvueModal }
}
export {}
`,
    })
  },
})

export default tailvueModule
