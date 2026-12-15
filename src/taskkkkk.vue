<script setup>
import { ref,watch } from 'vue';
const name = ref("Ali");
watch(name,(newValue,oldValue)=>{console.log("Name Changed!");
    console.log("old value",oldValue);
    console.log("New Value:",newValue);
});
</script>

<template>
    <h2>{{ name }}</h2>
    <button @click="name='Ahmed'">
        Change name
    </button>
</template>