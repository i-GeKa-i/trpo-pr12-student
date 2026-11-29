<script>
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import TaskForm from './components/TaskForm.vue'
import itemsUrl from './data/items.json?url&no-inline'
import { allFilter, fetchTasks, filters, findScenario } from './data/tasks.js'

export default {
  components: { FilterPanel, ItemList, TaskForm },
  data() {
    return {
      items: [],
      filters,
      currentFilter: allFilter,
      loading: true,
      error: '',
      nextId: 1,
    }
  },
  computed: {
    visibleItems() {
      if (this.currentFilter === allFilter) return this.items

      return this.items.filter(({ status }) => status === this.currentFilter)
    },
    visibleCount() {
      return this.visibleItems.length
    },
    filterIsActive() {
      return this.currentFilter !== allFilter
    },
  },
  mounted() {
    const name = new URLSearchParams(window.location.search).get('state')
    this.loadItems(findScenario(name))
  },
  methods: {
    async loadItems(scenario) {
      this.loading = true
      this.error = ''

      if (scenario?.state === 'loading') return

      try {
        if (scenario?.state === 'error') throw new Error(scenario.message)

        this.items = scenario?.state === 'empty' ? [] : await fetchTasks(itemsUrl)
      } catch (error) {
        this.error = error.message || 'Попробуйте загрузить данные ещё раз.'
      } finally {
        this.loading = false
      }
    },
    changeFilter(filter) {
      this.currentFilter = filter
    },
    resetFilter() {
      this.changeFilter(allFilter)
    },
    addTask(task) {
      this.items.unshift({ ...task, id: 'added-' + this.nextId })
      this.nextId += 1

      if (this.filterIsActive && this.currentFilter !== task.status) {
        this.changeFilter(task.status)
      }
    },
    removeTask(id) {
      this.items = this.items.filter((item) => item.id !== id)
    },
  },
}
</script>

<template>
  <main class="page">
    <header class="page-header">
      <h1>Менеджер задач</h1>
    </header>

    <div class="dashboard">
      <TaskForm v-if="!loading && !error" @add-task="addTask" />

      <section class="panel task-panel" aria-labelledby="tasks-heading">
        <header class="panel-header">
          <h2 id="tasks-heading">Список задач</h2>
          <p v-if="!loading && !error" class="task-count" aria-live="polite">
            {{ visibleCount }} из {{ items.length }}
          </p>
        </header>

        <FilterPanel
          v-if="!loading && !error"
          :filters="filters"
          :current-filter="currentFilter"
          @change-filter="changeFilter"
        />

        <div v-if="loading" class="state" role="status">
          <p>Загружаем задачи…</p>
        </div>
        <div v-else-if="error" class="state state-error">
          <div role="alert">
            <p>Не удалось загрузить задачи</p>
            <p>{{ error }}</p>
          </div>
          <button type="button" class="secondary-button" @click="loadItems()">
            Повторить загрузку
          </button>
        </div>
        <div v-else-if="!visibleCount" class="state" role="status">
          <p>{{ filterIsActive ? 'Нет задач с таким статусом' : 'Задач пока нет' }}</p>
          <button v-if="filterIsActive" type="button" class="secondary-button" @click="resetFilter">
            Показать все задачи
          </button>
        </div>
        <ItemList v-else :items="visibleItems" @remove-task="removeTask" />
      </section>
    </div>
  </main>
</template>
