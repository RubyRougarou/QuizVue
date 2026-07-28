<script setup>
import { reactive } from "vue";
import logo from "../assets/images/logo.png";
import { useRoute } from "vue-router";

const isActiveLink = (routePath) => {
  const route = useRoute();
  return route.path === routePath;
};
</script>

<template>
  <nav class="bg-blue-500 border-b border-blue-200">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between">
        <div
          class="flex flex-1 items-center justify-center md:items-stretch md:justify-start"
        >
          <RouterLink class="flex items-center shrink-0 mr-4" to="/">
            <img :src="logo" alt="Vue Job" class="w-auto h-10" />
            <span class="ml-2 text-2xl font-bold text-white hidden md:block"
              >Vue Quiz</span
            ></RouterLink
          >

          <div class="md:ml-auto">
            <div class="flex space-x-2">
              <RouterLink
                :class="[
                  isActiveLink('/')
                    ? 'bg-blue-900'
                    : 'hover:bg-blue-900 hover:text-white',
                  'text-white',
                  'rounded-md',
                  'px-3',
                  'py-2',
                  'transition',
                  'ease-in',
                  'delay-75',
                ]"
                to="/"
                >Home</RouterLink
              >
              <RouterLink
                :class="[
                  isActiveLink('/quizes')
                    ? 'bg-blue-900'
                    : 'hover:bg-blue-900 hover:text-white',
                  'text-white',
                  'rounded-md',
                  'px-3',
                  'py-2',
                  'transition',
                  'ease-in',
                  'delay-75',
                ]"
                to="/quizes"
                >Quizes</RouterLink
              >
              <!--              <RouterLink-->
              <!--                :class="[-->
              <!--                  isActiveLink('/jobs/add')-->
              <!--                    ? 'bg-green-900'-->
              <!--                    : 'hover:bg-green-900 hover:text-white',-->
              <!--                  'text-white',-->
              <!--                  'rounded-md',-->
              <!--                  'px-3',-->
              <!--                  'py-2',-->
              <!--                  'transition',-->
              <!--                  'ease-in',-->
              <!--                  'delay-75',-->
              <!--                ]"-->
              <!--                to="/jobs/add"-->
              <!--                >Add Job</RouterLink-->
              <!--              >-->
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>
