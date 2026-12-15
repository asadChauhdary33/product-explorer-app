
<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const totalPrice = computed(() => {
  return cart.cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ).toFixed(2)
})
</script>

<template>
  <div class="cart-page">

    <h1>My Shopping Cart</h1>

    <div v-if="cart.cartItems.length === 0" class="empty-cart">
      <h2>Your Cart is Empty!</h2>
      <router-link to="/">Continue Shopping</router-link>
    </div>

    <div v-else>

      <div
        v-for="item in cart.cartItems"
        :key="item.id"
        class="cart-item"
      >
        <img :src="item.thumbnail" :alt="item.title">

        <div class="item-info">
          <h3>{{ item.title }}</h3>
          <p>Price: ${{ item.price }}</p>

          <label>Quantity:</label>

          <input
            type="number"
            min="1"
            :value="item.quantity"
            @change="cart.updateQuantity(item.id, Number($event.target.value))"
          />

          <button @click="cart.removeFromCart(item.id)">
            Remove
          </button>
        </div>
      </div>

      <div class="total">
        <h2>Total: ${{ totalPrice }}</h2>
        <router-link to="/">Continue Shopping</router-link>
      </div>

    </div>
  </div>
</template>

<style scoped>
.cart-page {
  padding: 30px 5%;
}

.cart-page h1 {
  text-align: center;
  margin-bottom: 30px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 25px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.cart-item img {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.item-info {
  flex: 1;
}

input {
  width: 65px;
  padding: 8px;
  margin: 0 15px;
}

button {
  background: #d9534f;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 5px;
  cursor: pointer;
}

.total {
  text-align: right;
  margin-top: 30px;
}

.total h2 {
  color: #e67e22;
}

.total a,
.empty-cart a {
  color: #222;
}

.empty-cart {
  text-align: center;
  padding: 50px;
}

@media (max-width: 600px) {
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
