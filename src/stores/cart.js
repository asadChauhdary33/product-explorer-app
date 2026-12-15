
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {

  const cartItems = ref(
    JSON.parse(localStorage.getItem('cart')) || []
  )

  const totalItems = computed(() =>
    cartItems.value.reduce((total, item) => total + item.quantity, 0)
  )

  function addToCart(product) {
    const existing = cartItems.value.find(
      item => item.id === product.id
    )

    if (existing) {
      existing.quantity++
    } else {
      cartItems.value.push({
        ...product,
        quantity: 1
      })
    }
  }

  function removeFromCart(id) {
    cartItems.value = cartItems.value.filter(
      item => item.id !== id
    )
  }

  function updateQuantity(id, quantity) {
    const item = cartItems.value.find(
      item => item.id === id
    )

    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }

  watch(cartItems, (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart))
  }, { deep: true })

  return {
    cartItems,
    totalItems,
    addToCart,
    removeFromCart,
    updateQuantity
  }
})
