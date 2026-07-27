<!-- <script setup>
import { ref } from "vue";
const employeeName = "Maria Santos";
const department = "Human Resources";
const position = "Staff";

const num1 = 25;
const num2 = 4;

const count = ref(0);

function increment() {
  count.value++;
}
function decrement() {
  count.value--;
}
function reset() {
  count.value = 0;
}

const message = ref("Light Mode");
const bgColor = ref("white");

const companyLogo =
  "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/company-logo-design-template-e089327a5c476ce5c70c74f7359c5898_screen.jpg?ts=1672291305";

const website = ref("https://www.google.com");

const isDisable = false;
const isDisabled = ref(true);
</script>

<template>
  <div id="app" :class="{ dark: isDarkMode }">
    <h2>Employee Profile</h2>
    <p>Name: {{ employeeName }}</p>
    <p>Department: {{ department }}</p>
    <p>Position: {{ position }}</p>

    <h2>Number Product</h2>
    <p>Number 1: {{ num1 }}</p>
    <p>Number 2: {{ num2 }}</p>
    <p>Product: {{ num1 * num2 }}</p>

    <h2>Likes</h2>
    <p>Likes: {{ likes }}</p>
    <p>Count: {{ count }}</p>
    <button @click="increment">Count</button>
    <button @click="decrement">Undo</button>
    <button @click="reset">Reset</button>
    <p>After the {{ count }} likes</p>

    <div
      :style="{ backgroundColor: bgColor, color: textColor, padding: '10px' }"
    >
      Current Theme: {{ message }}
    </div>

    <button
      @click="
        message = 'Light Mode';
        bgColor = 'white';
        textColor = 'black';
      "
    >
      Go Light
    </button>
    <button
      @click="
        message = 'Dark Mode';
        bgColor = 'black';
        textColor = 'white';
      "
    >
      Go Dark
    </button>

    <h2>Company Logo</h2>
    <img :src="companyLogo" alt="Company Logo" class="logo" />

    <h2>Link</h2>
    <a :href="website" target="_blank">Open Website</a>

    <h2>Save</h2>

    <button :disabled="isDisable">[Save]</button>
  </div>
</template> -->
