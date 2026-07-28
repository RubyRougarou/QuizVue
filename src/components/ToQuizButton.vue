<script setup></script>

<template>
  <section class="py-4">
    <div class="container-xl lg:container m-auto">
      <div class="grid grid-cols-1 p-4 rounded-lg">
        <div class="p-6 rounded-lg shadow-md">
          <h2 class="text-2xl font-bold">For Quizers</h2>
          <p class="mt-2 mb-4">Browse our Vue Quizes and start one today</p>
          <RouterLink
            to="/quizes"
            class="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700"
          >
            Browse Quizes
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
