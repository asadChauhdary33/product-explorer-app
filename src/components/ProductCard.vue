
<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['add-to-cart'])
</script>

<template>
  <div class="product-card">
    <img :src="product.thumbnail" :alt="product.title">

    <div class="product-info">
      <h3>{{ product.title }}</h3>

      <p class="category">{{ product.category }}</p>

      <p class="price">${{ product.price }}</p>

      <p class="rating">
        ⭐ {{ product.rating }}
      </p>

      <div class="buttons">
        <router-link :to="`/product/${product.id}`">
          View Details
        </router-link>

        <button @click="$emit('add-to-cart', product)">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0,0,0,0.08);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-card img {
  width: 100%;
  height: 190px;
  object-fit: contain;
  padding: 10px;
}

.product-info {
  padding: 15px;
}

.product-info h3 {
  font-size: 17px;
}

.category {
  color: #777;
  text-transform: capitalize;
}

.price {
  color: #e67e22;
  font-size: 21px;
  font-weight: bold;
}

.rating {
  color: #555;
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.buttons a,
.buttons button {
  text-align: center;
  padding: 10px;
  border: none;
  border-radius: 5px;
  text-decoration: none;
  cursor: pointer;
}

.buttons a {
  background: #eee;
  color: #222;
}

.buttons button {
  background: #222;
  color: white;
}

.buttons button:hover {
  background: #e67e22;
}
</style>
