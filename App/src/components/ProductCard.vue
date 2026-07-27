<script setup>
import { ref } from "vue";

defineProps({
  products: String,
});
const emit = defineEmits(["add to cart"]);
const products = ref([
  {
    id: 1,
    name: "Lemonsito",
    price: 30,
  },
]);

const img =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTONUAZYsMiT02wkbyzq-9wtjZhz2RZZva7Vx2lYM4vspnbOS-70jkoAJU&s=10";
</script>
<template>
  <div>
    <h1>Products 1:</h1>
    <p>{{ products }}</p>
    <p>{{ img }}</p>
  </div>
</template>
