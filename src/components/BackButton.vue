<script setup>
defineProps({
  backTo: { type: String, required: true },
  where: { type: String, required: true },
});
</script>

<template>
  <section>
    <div class="container mx-auto md:ml-24 py-6 px-6 border-b-blue-400 w-fit">
      <RouterLink
        :to="`${backTo === 'home' ? '/' : `/${backTo}`}`"
        class="text-blue-500 hover:text-blue-600 flex items-center"
      >
        <i class="pi pi-arrow-circle-left mr-3"></i> Back to {{ where }}
      </RouterLink>
    </div>
  </section>
</template>
