<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSearch, type SearchItem, type SearchLoader } from './use-search'

const props = defineProps<{
  inputId: string
  load: SearchLoader<SearchItem>
}>()

const query = ref('')
const canSubmit = computed(() => query.value.trim().length >= 2)
const { state, search, cancel } = useSearch(props.load)

async function submit(): Promise<void> {
  if (!canSubmit.value) return
  await search(query.value)
}
</script>

<template>
  <form @submit.prevent="submit">
    <label :for="props.inputId">Search the catalog</label>
    <p :id="`${props.inputId}-hint`">Enter at least two characters.</p>
    <input
      :id="props.inputId"
      v-model.trim="query"
      type="search"
      minlength="2"
      required
      :aria-describedby="`${props.inputId}-hint`"
    >
    <button type="submit" :disabled="!canSubmit || state.status === 'loading'">
      Search
    </button>
    <button v-if="state.status === 'loading'" type="button" @click="cancel">
      Cancel search
    </button>
  </form>

  <p v-if="state.status === 'loading'" role="status" aria-live="polite">
    Searching.
  </p>
  <p v-else-if="state.status === 'empty'" role="status">
    No matching items were found.
  </p>
  <p v-else-if="state.status === 'error'" role="alert">
    {{ state.message }}
  </p>
  <ul v-else-if="state.status === 'success'" aria-label="Search results">
    <li v-for="item in state.items" :key="item.id">
      {{ item.label }}
    </li>
  </ul>
</template>
