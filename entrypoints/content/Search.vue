<script setup lang="ts">
import { ref } from 'vue';

import Counter from './Counter.vue';

const query = ref('');
console.log(123);
</script>

<template>
    <div class="search">
        <input v-model="query" placeholder="Search" />
        <p>Counter: {{ query }}</p>
        <Counter />
    </div>
</template>

<style scoped>
.search {
    position: fixed;
    top: 8px;
    right: 8px;
    z-index: 2147483647;
    padding: 8px;
    background: white;
    color: black;
}
</style>
