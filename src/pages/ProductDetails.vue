
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cart = useCartStore()

const product = ref(null)
const loading = ref(true)
const error = ref('')

async function fetchProduct() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch(
      `https://dummyjson.com/products/${route.params.id}`
    )

    if (!response.ok) {
      throw new Error('Product not found')
    }

    product.value = await response.json()

  } catch (err) {
    error.value = 'Unable to load product details.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchProduct)
</script>

<template>
  <div class="details-page">

    <p v-if="loading">Loading product details...</p>

    <p v-else-if="error">{{ error }}</p>

    <div v-else-if="product" class="details-card">

      <img :src="product.thumbnail" :alt="product.title">

      <div class="details-info">
        <h1>{{ product.title }}</h1>

        <p>{{ product.description }}</p>

        <h2>${{ product.price }}</h2>

        <p>Category: {{ product.category }}</p>

        <p>Rating: ⭐ {{ product.rating }}</p>

        <p>Brand: {{ product.brand || 'Not available' }}</p>

        <p>Stock: {{ product.stock }}</p>

        <button @click="cart.addToCart(product)">
          Add to Cart
        </button>

        <router-link to="/">Back to Products</router-link>
      </div>

    </div>

  </div>
</template>

<style scoped>
.details-page {
  padding: 40px 5%;
}

.details-card {
  display: flex;
  gap: 40px;
  align-items: center;
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.1);
}

.details-card img {
  width: 40%;
  max-height: 400px;
  object-fit: contain;
}

.details-info {
  flex: 1;
}

.details-info h2 {
  color: #e67e22;
}

button {
  background: #222;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 15px;
}

.details-info a {
  color: #333;
}

@media (max-width: 650px) {
  .details-card {
    flex-direction: column;
  }

  .details-card img {
    width: 100%;
  }
}
</style>
