<script setup>
import MovieCard from "./components/MovieCard.vue";

import { ref, computed } from "vue";

//Component
//<script setup> nya <template>

//Ecmascript Import
// import StudentCard from "./components/StudentCard.vue";
// import Header from "./components/Header.vue";
// import Footer from "./components/Footer.vue";
// import EmployeeCard from "./components/EmployeeCard.vue";
//Passing Props

//Class Object Binding
</script>

<template>
  <div>
    <!-- <EmployeeCard name="Ana" department="HR" :employeeOfTheMonth="true" />
    <EmployeeCard name="Carlo" department="IT" :employeeOfTheMonth="false" />
    <EmployeeCard
      name="Sophia"
      department="Finance"
      :employeeOfTheMonth="true"
    /> -->

    <MovieCard
      movieName="Beauty and The Beast"
      director="April Mae Ayta"
      :isSold="true"
    />
  </div>
</template>
