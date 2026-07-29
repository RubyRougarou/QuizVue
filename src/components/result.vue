<script setup>
const props = defineProps(["quizLength", "correctAnswers"]);
</script>

<template>
  <div class="text-center py-16">
    <p>Your Results...</p>
    <h1>{{ quizLength }}/{{ correctAnswers }}</h1>
    <RouterLink to="/">Go Back</RouterLink>
  </div>
</template>
