<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const email = ref("");
const password = ref("");
const message = ref("");

function handleLogin() {
  if (email.value && password.value) {
    router.push("/home");
  } else {
    message.value = "Please enter email and password.";
  }
}
</script>

<template>
  <div>
    <div class="login-box">
      <h2 class="title">Vegetable Order</h2>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="field">
          <input v-model="email" type="email" placeholder="Email" />
        </div>
        <div class="pass">
          <input v-model="password" type="password" placeholder="Password" />
        </div>
        <button type="submit">Login</button>
      </form>

      <p v-if="message" class="error-msg">{{ message }}</p>
    </div>
  </div>
</template>
