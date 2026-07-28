<script setup>
import BackButton from "../components/BackButton.vue";
import { onMounted } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";

const route = useRoute();
const id = route.params.id;

onMounted(async () => {
  const response = await axios.get(`/api/questions/${id}`);
  console.log(response.data.questions);
});
</script>

<template>
  <div>
    <div>
      <BackButton back-to="quizes" where="Quizes" />
    </div>
  </div>
</template>
