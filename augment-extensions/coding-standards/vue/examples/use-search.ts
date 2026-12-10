import { onScopeDispose, readonly, ref } from 'vue'

export interface SearchItem {
  id: string
  label: string
}

export type SearchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'success'; items: readonly T[] }
  | { status: 'error'; message: string }

export type SearchLoader<T> = (
  term: string,
  signal: AbortSignal,
) => Promise<readonly T[]>

export function useSearch<T>(load: SearchLoader<T>) {
  const state = ref<SearchState<T>>({ status: 'idle' })
  let activeController: AbortController | undefined
  let latestRequest = 0

  async function search(term: string): Promise<void> {
    activeController?.abort()
    activeController = undefined
    const requestId = ++latestRequest
    const normalizedTerm = term.trim()

    if (!normalizedTerm) {
      state.value = { status: 'idle' }
      return
    }

    const controller = new AbortController()
    activeController = controller
    state.value = { status: 'loading' }

    try {
      const items = await load(normalizedTerm, controller.signal)
      if (requestId !== latestRequest || controller.signal.aborted) return

      state.value = items.length === 0
        ? { status: 'empty' }
        : { status: 'success', items }
    } catch {
      if (requestId !== latestRequest || controller.signal.aborted) return

      state.value = {
        status: 'error',
        message: 'Search failed. Check your connection and try again.',
      }
    } finally {
      if (requestId === latestRequest) activeController = undefined
    }
  }

  function cancel(): void {
    latestRequest += 1
    activeController?.abort()
    activeController = undefined
    if (state.value.status === 'loading') state.value = { status: 'idle' }
  }

  onScopeDispose(cancel)

  return {
    state: readonly(state),
    search,
    cancel,
  }
}
