<script>
import { priorityTitles, statusTitles } from '../data/tasks.js'

export default {
  emits: ['add-task'],
  data() {
    return {
      title: '',
      status: 'new',
      priority: 2,
      titleError: '',
      statusTitles,
      priorityTitles,
    }
  },
  methods: {
    submitTask() {
      const title = this.title.trim()

      if (!title) {
        this.titleError = 'Введите название задачи.'
        this.$refs.title.focus()
        return
      }

      this.$emit('add-task', { title, status: this.status, priority: this.priority })
      this.title = ''
      this.status = 'new'
      this.priority = 2
      this.titleError = ''
      this.$refs.title.focus()
    },
    clearTitleError() {
      this.titleError = ''
    },
  },
}
</script>

<template>
  <section class="panel form-panel" aria-labelledby="form-heading">
    <h2 id="form-heading">Новая задача</h2>
    <form class="task-form" novalidate @submit.prevent="submitTask">
      <div class="form-field">
        <label for="task-title">Название</label>
        <input
          id="task-title"
          ref="title"
          v-model="title"
          type="text"
          maxlength="100"
          placeholder="Например, подготовить отчёт"
          required
          :aria-invalid="Boolean(titleError)"
          :aria-describedby="titleError ? 'task-title-error' : undefined"
          @input="clearTitleError"
        >
        <p v-if="titleError" id="task-title-error" class="field-error" role="alert">
          {{ titleError }}
        </p>
      </div>

      <div class="form-field">
        <label for="task-status">Статус</label>
        <select id="task-status" v-model="status">
          <option v-for="(label, id) in statusTitles" :key="id" :value="id">{{ label }}</option>
        </select>
      </div>

      <div class="form-field">
        <label for="task-priority">Приоритет</label>
        <select id="task-priority" v-model="priority">
          <option v-for="(label, id) in priorityTitles" :key="id" :value="Number(id)">
            {{ label }}
          </option>
        </select>
      </div>

      <button type="submit" class="primary-button"><span aria-hidden="true">+</span> Добавить задачу</button>
    </form>
  </section>
</template>
