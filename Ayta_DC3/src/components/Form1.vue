<script setup>
import { ref, defineProps } from "vue";

const email = ref("");
const password = ref("");

function submitForm() {
  alert("Login Successfully");
}
const studName = ref("");
const course = ref("");
const year = ref("");
const message = ref("");

// function register() {
//   message.value = `Welcome ${studName.value} from ${course.value} and year ${year.value}`;
// }

const emit = defineEmits(["submitStudent"]);
function saveStudent() {
  emit("submitStudent", {
    studName: studName.value,
    course: course.value,
    year: year.value,
  });
}
</script>
<template>
  <h1>Student Form</h1>
  <form @submit.prevent="submitForm">
    <input
      v-model="email"
      type="email"
      placeholder="Enter your email.."
      required
    />
    <input
      v-model="password"
      type="password"
      placeholder="Enter your password.."
    />
    <button type="submit">Submit</button>
  </form>
  <hr />
  <br />
  <form @submit.prevent="saveStudent">
    <input v-model="studName" type="studName" />
    <select v-model="course">
      <option>BSIT</option>
      <option>BSCS</option>
      <option>BSCE</option>
    </select>
    <input v-model="year" type="year" /><br />
    <!-- <button type="submit">Register</button> -->
    <!-- <p>{{ message }}</p> -->
    <button @click="saveStudent">Save</button>

    <h2>Student Name: {{ studName }}</h2>
  </form>
</template>
