<script setup>
import { onMounted, reactive } from "vue";
import axios from "axios";
import BackButton from "../components/BackButton.vue";

const state = reactive({
  categories: [],
  isLoading: false,
});

onMounted(async () => {
  const response = await axios.get("/api/questions");
  state.categories = response.data;
});
</script>

<template>
  <section>
    <div>
      <BackButton backTo="home" where="Home" />
      <div class="flex max-w-6xl mx-auto gap-10 mt-10">
        <RouterLink
          v-for="category in state.categories"
          :key="category.id"
          :to="`/quizes/${category.id}`"
        >
          <img
            :src="category.img"
            :alt="category.name"
            class="h-[250px] w-[350px] rounded"
          />
          <p class="text-2xl text-center mt-2">{{ category.name }}</p>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
