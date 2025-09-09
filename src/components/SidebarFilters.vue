<template>
  <div class="sidebar">
    <h3>Filter by Category</h3>
    <ul>
      <li
        v-for="cat in categories"
        :key="cat"
        :class="{ active: selected === cat }"
        @click="$emit('update-category', cat)"
      >
        {{ cat }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: ["selected"],
  data() {
    return {
      categories: ["All", "Running", "Basketball", "Lifestyle", "Training"]
    };
  }
};
</script>

<style scoped>
.sidebar {
  padding: 1rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}

.sidebar h3 {
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 0.5rem;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.2s;
}

.sidebar li:hover,
.sidebar li.active {
  background: #000;
  color: #fff;
}
</style>
