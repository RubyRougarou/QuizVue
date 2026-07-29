<script setup>
import BackButton from "../components/BackButton.vue";
import { onMounted, reactive, ref } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";

import Question from "../components/Question.vue";
import Result from "../components/Result.vue";

const route = useRoute();
const id = route.params.id; // this is a string by default

const state = reactive({
  questions: [],
});

const userAnswers = ref({});
const totalScore = ref(0);
const isFinished = ref(false);

const saveAnswer = ({ questionId, answer }) => {
  userAnswers.value[questionId] = answer;
};

const submitQuiz = () => {
  Object.values(userAnswers.value).forEach((answer) => {
    if (answer.isCorrect) {
      totalScore.value++;

      isFinished.value = true;
    }
  });
};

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
          <Question
            v-for="question in state.questions"
            :key="question.id"
            :question="question"
            @selectedAnswer="saveAnswer"
          />
        </div>
        <div>
          <button
            v-show="!isFinished"
            class="p-1.5 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-700 transition delay-75"
            @click="submitQuiz"
          >
            Finish Quiz
          </button>
        </div>
        <Result :score="totalScore" />
      </div>
    </div>
  </div>
</template>
