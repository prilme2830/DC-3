<!-- <script setup>
// const firstname = 'April';
// const lastName = 'Ayta';

// const age = 23;

// const price =10;
// const quantity = 5;


const course = "tanga";

import { ref } from 'vue';

const count = ref(0);

function increment() {
  count.value++;
}

function decrement() {
  count.value--;
}

const message = ref("Gwapa");


const image = ref("https://imageio.forbes.com/specials-images/imageserve/646e6affb9a2a85595a62c39/0x0.jpg?format=jpg&crop=1573,1574,x239,y256,safe&height=416&width=416&fit=bounds");
  
const website = ref("https://www.google.com");

const isDisabled = true;

const isActive = true;

</script>

<template>
  <div class="sample">
    <!-- <h1>Welcome, {{ firstname }} {{ lastName }}!</h1> -->
<!-- <h1>Age: {{ age }}</h1> -->

<!-- <h1>Price: {{ price }}</h1>
    <h1>Quantity: {{ quantity }}</h1>
    <h1>Total: {{ price * quantity}}</h1>
     -->

<!-- <h2> {{ course.toUpperCase() }}</h2> -->

<!-- <h2>Count: {{ count }}</h2>
    <button @click="increment">Increment</button>
    <button @click="decrement">Decrease</button>
    <button @click="count = 0">Reset</button> -->

<!-- <button @click="count++">Increment</button>
    <button @click="count--">Decrease</button> -->

<!-- <h3>{{ message }}</h3>
    <button @click="message = 'Bayot'">Change Message</button>
    
 <h2> <img :src="image" alt="Taylor Swift" style="width:200px; height:200px; object-fit:cover;" /></h2>

    <h2> <a v-bind:href="website" target="_blank">Visit Website</a></h2>

    <button :disabled="isDisabled">KALUOD NIMO TIYA Uy</button>

    <!-- <button :class="{ active: isActive }">Active Button</button> -->

<!-- <p :class="{active: isActive}">Sample</p> -->

<!-- <p :style="{ color: 'white', backgroundColor: 'black' , fontWeight: 'bold', fontFamily: 'Monaco, sans-serif', fontSize: '16px' }">BUANGA KA</p>
  </div> -->
<!-- </template>



<!-- STYLE mwhwhehehhehheh -->
<!-- <style>
      .active {
        color: red;
        font-weight: bold;
      }
  </style> -->
--> --> -->
<!-- <script setup>
import { ref } from "vue";
import ProductCard from "./components/ProductCard.vue";
import Cart from "./components/Cart.vue";
</script> -->

<script setup>
import { RouterView } from "vue-router";
</script>

<template>
  <router-view />
</template>
