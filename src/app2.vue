<script setup>
import {ref,computed} from 'vue'

const count =ref(100)
const doubleCount = computed(() => count.value + 10)



function increment()
{
    count.value=10
}

</script>

<template>

<h1>Counter</h1>
<h2>count:{{count}}</h2>
<h2>double:{{doubleCount}}</h2>    
<button @click ="increment">increase</button>
</template>