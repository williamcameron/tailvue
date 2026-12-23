import type { TailvueModal, TailvueToast } from 'tailvue'

export function checkTailvueInjections () {
  const { $toast, $modal } = useNuxtApp()
  const toast: TailvueToast = $toast
  const modal: TailvueModal = $modal
  // @ts-expect-error Toast messages must be strings.
  toast.success(42)
  // @ts-expect-error Modal titles must be strings.
  modal.show({ title: 42 })
  return { toast, modal }
}
