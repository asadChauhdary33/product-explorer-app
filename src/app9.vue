<script setup>
import { ref,computed}from 'vue'

const price=ref(25)
const quantity=ref(3)

const total=computed(()=>price.value*quantity.value)

</script>

<template>
    <div>
        <p>Price:{{ price }}</p>
        <p>Quantity{{ quantity }}</p>

        <P>Total{{ total }}</P>

        <button @click="quantity++">+1</button>
        <button @click="quantity--">-1</button>

        </div>
        </template>