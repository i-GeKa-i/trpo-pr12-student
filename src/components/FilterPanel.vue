<script>
export default {
  props: {
    filters: { type: Array, required: true },
    currentFilter: { type: String, required: true },
  },
  emits: ['change-filter'],
}
</script>

<template>
  <div class="filters" role="group" aria-label="Фильтр по статусу">
    <button
      v-for="filter in filters"
      :key="filter.id"
      type="button"
      :aria-pressed="filter.id === currentFilter"
      @click="$emit('change-filter', filter.id)"
    >
      {{ filter.title }}
    </button>
  </div>
</template>
