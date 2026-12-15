
<template>
  <nav class="navbar">
    <h2>Product Explorer</h2>

    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/cart">
        Cart ({{ cartCount }})
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const cartCount = computed(() => cart.totalItems)
</script>

<style scoped>
.navbar {
  background: #222;
  color: white;
  padding: 18px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.nav-links a:hover {
  color: orange;
}
</style>
