<script setup>
import { ref, toRaw } from "vue";
import Logo from "../assets/images/logo.png";

const { question } = defineProps(["question"]);

const emit = defineEmits(["selectedAnswer"]);

const answers = ref(null);

const sendAnswer = () => {
  emit("selectedAnswer", {
    questionId: question.id,
    answer: answers.value,
  });
};

const optionsArray = question.options;
</script>

<template>
  <section>
    <div class="max-w-xl mx-auto mt-10">
      <div class="text-2xl font-bold mb-8">
        <h2>{{ question.id }}) {{ question.text }}</h2>
      </div>
      <div class="">
        <div class="flex gap-3 items-center justify-start">
          <div>
            <div
              class="flex items-center p-3 cursor-pointer hover:bg-gray-100 rounded"
              v-for="(option1, index) in optionsArray"
              :key="index"
            >
              <input
                type="radio"
                :name="`questions-${question.id}`"
                :id="`op-${option1.id}-q${question.id}`"
                :value="option1"
                v-model="answers"
                @change="sendAnswer"
              />
              <label
                class="ml-2 cursor-pointer"
                :for="`op-${option1.id}-q${question.id}`"
                >{{ option1.id }}) {{ option1.text }}</label
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
