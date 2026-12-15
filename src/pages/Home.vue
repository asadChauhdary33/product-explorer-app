
<script setup>
import { ref, computed, onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import ProductCard from '../components/ProductCard.vue'
import { useDebounce } from '../composables/useDebounce'
import { useCartStore } from '../stores/cart'

const products = ref([])
const categories = ref([])
const search = ref('')
const category = ref('')
const loading = ref(false)
const error = ref('')

const debouncedSearch = useDebounce(search, 500)

const cart = useCartStore()

async function fetchProducts() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch('https://dummyjson.com/products')

    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }

    const data = await response.json()

    products.value = data.products

    categories.value = [
      ...new Set(data.products.map(product => product.category))
    ]

  } catch (err) {
    error.value = 'Unable to load products. Please try again.'
  } finally {
    loading.value = false
  }
}

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.value.toLowerCase())

    const matchesCategory = category.value === '' ||
      product.category === category.value

    return matchesSearch && matchesCategory
  })
})

onMounted(fetchProducts)
</script>

<template>
  <div class="home">
    <h1>Explore Our Products</h1>
    <p>Find your favourite products at great prices.</p>

    <SearchBar
      v-model:search="search"
      v-model:category="category"
      :categories="categories"
    />

    <div v-if="loading" class="message">
      Loading products...
    </div>

    <div v-else-if="error" class="message error">
      {{ error }}
      <button @click="fetchProducts">Try Again</button>
    </div>

    <div v-else-if="filteredProducts.length === 0" class="message">
      No products found.
    </div>

    <div v-else class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @add-to-cart="cart.addToCart"
      />
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 30px 5%;
}

.home h1 {
  text-align: center;
  color: #222;
}

.home p {
  text-align: center;
  color: #666;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
  margin-top: 30px;
}

.message {
  text-align: center;
  padding: 40px;
  font-size: 20px;
}

.error {
  color: red;
}

button {
  padding: 10px 20px;
  cursor: pointer;
}
</style>
