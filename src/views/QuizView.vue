<script setup>
import BackButton from "../components/BackButton.vue";
import { onMounted, reactive } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";

import Question from "../components/Question.vue";
import Result from "../components/result.vue";

const route = useRoute();
const id = route.params.id; // this is a string

const state = reactive({
  questions: [],
});

onMounted(async () => {
  const response = await axios.get(`/api/questions/${id}`);
  state.questions = response.data.questions;
});
</script>

<template>
  <div>
    <div>
      <BackButton back-to="quizes" where="Quizes" />
      <div class="flex justify-between mx-48">
        <div>
          <Question v-for="question in state.questions" :question="question" />
        </div>
        <Result />
      </div>
    </div>
  </div>
</template>
