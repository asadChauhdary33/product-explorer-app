
<template>
  <div class="search-section">
    <input
      type="text"
      placeholder="Search products..."
      :value="search"
      @input="$emit('update:search', $event.target.value)"
    />

    <select
      :value="category"
      @change="$emit('update:category', $event.target.value)"
    >
      <option value="">All Categories</option>

      <option
        v-for="item in categories"
        :key="item"
        :value="item"
      >
        {{ item }}
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  search: String,
  category: String,
  categories: Array
})

defineEmits(['update:search', 'update:category'])
</script>

<style scoped>
.search-section {
  display: flex;
  gap: 15px;
  margin: 25px 0;
}

input, select {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
}

input {
  flex: 1;
}

select {
  min-width: 180px;
}
</style>
