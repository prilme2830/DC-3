<script setup>
import { defineProps } from "vue";

defineProps({
  name: String,
  id: String,
  email: String,
  course: String,
  yearLevel: String,
  agreement: Boolean,
  info: String,
});
</script>
<template>
  <h1>Student Form</h1>
  <h4>Student Name: {{ name }}</h4>
  <h4>Student ID: {{ id }}</h4>
  <h4>Student Email: {{ email }}</h4>
  <h4>Student Course: {{ course }}</h4>
  <h4>Student Year Level: {{ yearLevel }}</h4>
  <h4>Student Agreement: {{ agreement }}</h4>
  <h4>Student Information: {{ info }}</h4>
</template>
