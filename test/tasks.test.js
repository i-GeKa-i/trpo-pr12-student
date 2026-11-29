import assert from 'node:assert/strict'
import test from 'node:test'
import items from '../src/data/items.json' with { type: 'json' }
import { fetchTasks } from '../src/data/tasks.js'

function dataUrl(tasks) {
  return 'data:application/json,' + encodeURIComponent(JSON.stringify(tasks))
}

test('загружает исходные задачи без изменений и принимает пустой массив', async () => {
  assert.deepEqual(await fetchTasks(dataUrl(items)), items)
  assert.deepEqual(await fetchTasks(dataUrl([])), [])
})

test('отклоняет повторяющийся id и задачи с некорректными полями', async () => {
  const task = items[0]

  for (const input of [
    [task, task],
    [{ ...task, title: '  ' }],
    [{ ...task, status: ['doing'] }],
    [{ ...task, priority: 4 }],
  ]) {
    await assert.rejects(fetchTasks(dataUrl(input)), /некорректные данные/)
  }
})
