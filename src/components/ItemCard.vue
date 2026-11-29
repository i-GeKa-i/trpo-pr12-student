<script>
import { priorityTitles, statusTitles } from '../data/tasks.js'

export default {
  props: {
    item: { type: Object, required: true },
  },
  emits: ['remove-task'],
  computed: {
    statusTitle() {
      return statusTitles[this.item.status]
    },
    priorityTitle() {
      return priorityTitles[this.item.priority]
    },
  },
}
</script>

<template>
  <li class="task-card">
    <div class="task-card-main">
      <h3>{{ item.title }}</h3>
      <p class="priority">{{ priorityTitle }} приоритет</p>
    </div>
    <span class="status" :data-status="item.status">{{ statusTitle }}</span>
    <button
      type="button"
      class="remove-button"
      :aria-label="'Удалить задачу «' + item.title + '»'"
      @click="$emit('remove-task', item.id)"
    >
      Удалить
    </button>
  </li>
</template>
