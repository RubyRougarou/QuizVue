import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import QuizesView from "../views/QuizesView.vue";
import QuizView from "../views/QuizView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: Home },
    { path: "/quizes", name: "quizes", component: QuizesView },
    { path: "/quizes/:id", name: "quiz", component: QuizView },
  ],
});

export default router;
