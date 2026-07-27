<script setup>
import { ref } from "vue";
const email = ref("");
const password = ref("");
const message = ref("");
const loggedIn = ref(false);

function handleLogin() {
  if (email.value && password.value) {
    loggedIn.value = true;
    message.value = `Welcome ${email.value}`;
  } else {
    message.value = "Please enter email and password.";
  }
}
</script>
<template>
  <body>
    <form v-if="!loggedIn" class="login-form" @submit.prevent="handleLogin">
      <table>
        <tr>
          <td>
            <input v-model="email" type="email" placeholder="Email" />
          </td>
        </tr>
        <tr>
          <td>
            <input v-model="password" type="password" placeholder="Password" />
          </td>
        </tr>
        <tr>
          <td>
            <button type="submit">Login</button>
          </td>
        </tr>
      </table>
    </form>
  </body>
</template>

<!-- <input v-model="password" type="password" placeholder="Password" />
          <button type="submit">Login</button> -->
