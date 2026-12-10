<script setup lang="ts">
import { computed } from 'vue'

interface SelectableItem {
  id: string
  label: string
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  items: readonly SelectableItem[]
  modelValue?: string | null
}>(), {
  modelValue: null,
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string | null): void
  (event: 'select', item: SelectableItem): void
}>()

defineSlots<{
  details(props: { item: SelectableItem }): unknown
}>()

const selectedItem = computed(() =>
  props.items.find((item) => item.id === props.modelValue),
)

function selectItem(item: SelectableItem): void {
  if (item.disabled) return

  const nextValue = props.modelValue === item.id ? null : item.id
  emit('update:modelValue', nextValue)
  emit('select', item)
}
</script>

<template>
  <ul>
    <li v-for="item in props.items" :key="item.id">
      <button
        type="button"
        :disabled="item.disabled"
        :aria-pressed="props.modelValue === item.id"
        @click="selectItem(item)"
      >
        {{ item.label }}
      </button>
    </li>
  </ul>

  <p v-if="props.items.length === 0" role="status">
    No options are available.
  </p>

  <slot v-else-if="selectedItem" name="details" :item="selectedItem" />
</template>
