import { defineNuxtPlugin } from '#app'
import { useToast, useModal, ModalBase, PushButton } from 'tailvue'
import type { TailvueModal, TailvueToast } from 'tailvue'

function clientOnly (): never {
  throw new Error('Tailvue toast and modal services can only be used in the browser.')
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('PushButton', PushButton)
  nuxtApp.vueApp.component('ModalBase', ModalBase)

  const toast: TailvueToast = import.meta.client ? useToast() : {
    show: clientOnly, success: clientOnly, info: clientOnly,
    danger: clientOnly, warning: clientOnly, denied: clientOnly,
  }
  const modal: TailvueModal = import.meta.client ? useModal() : { show: clientOnly }

  return { provide: { toast, modal } }
})
