<script setup>
import { ref } from "vue";

const vegetables = ref([
  { id: 1, name: "Tomato", price: 40, unit: "kg" },
  { id: 2, name: "Carrot", price: 35, unit: "kg" },
  { id: 3, name: "Cabbage", price: 25, unit: "piece" },
  { id: 4, name: "Potato", price: 30, unit: "kg" },
  { id: 5, name: "Onion", price: 45, unit: "kg" },
]);

const cart = ref([]);

function addToCart(veg) {
  const existing = cart.value.find((item) => item.id === veg.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.value.push({ ...veg, quantity: 1 });
  }
}

function removeToCart(veg) {
  const existing = cart.value.find((item) => item.id === veg.id);
  if (!existing) return;

  if (existing.quantity > 1) {
    existing.quantity--;
  } else {
    cart.value = cart.value.filter((item) => item.id !== veg.id);
  }
}
function reset() {
  cart.value = [];
}
</script>

<template>
  <div class="home">
    <h2 class="title">Vegetable Order</h2>
    <p>Fresh vegetables, delivered to your door.</p>

    <div class="product-grid">
      <div v-for="veg in vegetables" :key="veg.id" class="product-card">
        <h3>{{ veg.name }}</h3>
        <p>₱{{ veg.price }} / {{ veg.unit }}</p>
        <button @click="addToCart(veg)">Add to Cart</button>
        <button @click="removeToCart(veg)">Remove to Cart</button>
      </div>
    </div>

    <p class="cart-count">Items in cart: {{ cart.length }}</p>
  </div>
  <div class="summary">
    <h3>Your Order:</h3>
    <p v-if="cart.length === 0" class="emptymssg">No Item Yet</p>
    <li v-for="item in cart" :key="item.id" class="order-item">
      <span
        >{{ item.name }} x{{ item.quantity }} - ₱{{
          item.price * item.quantity
        }}</span
      >
    </li>
    <p v-if="cart.length > 0" class="total">
      Total: ₱{{ cart.reduce((sum, i) => sum + i.price, 0) }}
    </p>
    <button v-if="cart.length > 0" @click="reset">Reset Order</button>
  </div>
</template>

<style>
.home {
  padding: 20px;
  font-family: Georgia, "Times New Roman", serif;
}

.title {
  font-size: xx-large;
  color: black;
  margin-bottom: 4px;
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  width: 100%;
}

.product-card {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.product-card button {
  margin-top: 10px;
  background: #2f9e6f;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.product-card button:hover {
  background: #257d59;
}

.cart-count {
  margin-top: 20px;
  font-weight: bold;
}
.order-summary {
  margin-top: 30px;
  background: #ffffff;
  border-radius: 10px;
  padding: 16px 20px;
  max-width: 400px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.order-list {
  list-style: none;
  padding: 0;
  margin: 10px 0;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #eee;
}

.remove-x {
  background: none;
  border: none;
  color: #b3261e;
  font-weight: bold;
  cursor: pointer;
  font-size: 0.9rem;
}

.empty-msg {
  color: #888;
  font-style: italic;
}

.total {
  font-weight: bold;
  margin-top: 10px;
  border-top: 1px solid #ccc;
  padding-top: 8px;
}
</style>
