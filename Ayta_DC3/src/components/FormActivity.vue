<!-- <script setup>
import { ref, defineProps } from "vue";

const name = ref("");
const age = ref("");
const address = ref("");
const course = ref("");
const year = ref("");

const message = ref("");

function submitForm() {
  message.value = `Welcome, ${name.value}!, from ${address.value}. You are ${age.value} from the ${course.value} and year ${year.value}`;
}

function register() {
  alert("Registered Successfully");
}

//registration

const fname = ref("");
const lname = ref("");
const mi = ref("");
const lugar = ref("");
const email = ref("");
const birthdate = ref("");
const shortdescription = ref("");
</script>
<template>
  <h1>Welcome Form</h1>
  <form @submit.prevent="submitForm">
    <input v-model="name" placeholder="Enter your name" /><br />
    <input v-model="age" placeholder="Enter your age" /><br />
    <input v-model="address" placeholder="Enter your address" /><br />
    <select v-model="course" placeholder="Enter your course">
      <option>BSIT</option>
      <option>BSA</option>
      <option>BSN</option>
      <option>BSCS</option>
    </select>
    <br />
    <input v-model="year" placeholder="Enter your year" /><br />
    <button type="submit">Submit</button>
    <p>{{ message }}</p>
  </form>

  <h1>Registration Form</h1>
  <form @submit.prevent="register">
    <input v-model="fname" placeholder="Enter your first name" /><br />
    <input v-model="lname" placeholder="Enter your last name" /><br />
    <input v-model="mi" placeholder="Enter your middle initial" /><br />
    <input v-model="lugar" placeholder="Enter your address" /><br />
    <input v-model="email" placeholder="Enter your email" /><br />
    <textarea v-model="shortdescription">Short Description</textarea><br />

    <button type="submit">Register</button>

    <h2>First name: {{ fname }}</h2>
    <h2>Last name: {{ lname }}</h2>
    <h2>Middle Initial: {{ mi }}</h2>
    <h2>Address: {{ lugar }}</h2>
    <h2>Email: {{ email }}</h2>
    <p>Short Description: {{ shortdescription }}</p>
  </form>
</template> -->
