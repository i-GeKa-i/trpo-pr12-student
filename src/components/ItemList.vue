<script>
import ItemCard from './ItemCard.vue'

export default {
  components: { ItemCard },
  props: {
    items: { type: Array, required: true },
  },
}
</script>

<template>
  <ul class="task-list">
    <ItemCard v-for="item in items" :key="item.id" :item="item" />
  </ul>
</template>
