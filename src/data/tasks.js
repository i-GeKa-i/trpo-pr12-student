import filters from './filters.json' with { type: 'json' }
import uiStates from './ui_states.json' with { type: 'json' }

export const allFilter = 'all'
export const statusTitles = Object.fromEntries(
  filters.filter((filter) => filter.id !== allFilter).map(({ id, title }) => [id, title]),
)

export const priorityTitles = {
  1: 'Высокий',
  2: 'Средний',
  3: 'Низкий',
}

export { filters }

export function findScenario(name) {
  return uiStates.find(({ state }) => state === name)
}

export async function fetchTasks(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Сервер вернул HTTP ' + response.status + '.')
  }

  const tasks = await response.json()
  const ids = new Set()
  const isValid = Array.isArray(tasks) && tasks.every((task) => {
    if (
      !task ||
      !Number.isSafeInteger(task.id) ||
      task.id < 1 ||
      ids.has(task.id) ||
      typeof task.title !== 'string' ||
      !task.title.trim() ||
      typeof task.status !== 'string' ||
      !Object.hasOwn(statusTitles, task.status) ||
      !Number.isInteger(task.priority) ||
      !Object.hasOwn(priorityTitles, task.priority)
    ) {
      return false
    }

    ids.add(task.id)
    return true
  })

  if (!isValid) {
    throw new Error('Файл задач содержит некорректные данные.')
  }

  return tasks
}
