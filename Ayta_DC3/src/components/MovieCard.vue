<script setup>
import { ref, computed } from "vue";

defineProps({
  movieName: String,
  director: String,
  isSold: Boolean,
});

const name = ref("April May Ayta");
const age = ref(22);
const course1 = ref("BSIT-3");

const students = ref([
  { id: 1, names: "Realm", passed: "true" },
  { id: 2, names: "Armand", passed: "false" },
  { id: 3, names: "Prel", passed: "true" },
]);

const totalStud = computed(() =>
  students.value.filter((students) => students.startsWith("R")),
);

const courses = ref(["BSIT", "BSCRIM", "COE", "BSHM"]);

const showNalang = true;

const fname = ref("Jaff");
const lname = ref("Teves");

const score = ref(75);

const fullName = computed(() => fname.value + " " + lname.value);
</script>
<template>
  <div>
    <h1>{{ fullName }}</h1>
    <hr />
    <p v-if="score >= 90">Dats dakoa</p>
    <p v-else-if="score <= 74">ah bugo</p>
    <p v-else>undang nalang</p>
    <hr />
    <p v-show="showNalang">WELCOME YAWA!</p>
    <hr />
    <ul>
      <li v-for="course in courses" :key="course">{{ course }}</li>
    </ul>
    <hr />

    <h3>Name: {{ name }}</h3>
    <h3>Age: {{ age }}</h3>
    <h3>Course: {{ course1 }}</h3>
    <hr />

    <p :class="{ sold: isSold }">{{ movieName }}</p>
    <p>{{ director }}</p>
  </div>
</template>
<style>
.sold {
  color: blue;
  font-weight: bolder;
}
</style>
