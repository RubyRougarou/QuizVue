<script setup>
import { ref } from "vue";

const { question } = defineProps(["question"]);

const answers = ref(null);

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
                name="options"
                :id="option1.id"
                :value="option1"
                v-model="answers"
              />
              <label class="ml-2" :for="option1.id"
                >{{ option1.id }}) {{ option1.text }}</label
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <p>{{ answers }}</p>
  </section>
</template>
