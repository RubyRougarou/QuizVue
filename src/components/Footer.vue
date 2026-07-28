<script setup>
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-t-blue-200 flex">
    <div class="p-5 flex-center">{{ currentYear }}. All rights reserved.</div>
  </footer>
</template>
