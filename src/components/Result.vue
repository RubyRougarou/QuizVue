<script setup>
const props = defineProps(["score"]);
</script>

<template>
  <div class="text-center py-16">
    <p>Your Results...</p>
    <h2 class="mb-3">{{ props.score || 0 }}/3</h2>
    <RouterLink class="bg-blue-500 text-white p-1.5 rounded" to="/"
      >Go Back</RouterLink
    >
  </div>
</template>
