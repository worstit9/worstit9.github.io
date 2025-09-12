import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { createRouter, createWebHistory } from "vue-router";
import JobAssist from "./pages/job-assist.vue";

const routes = [
  {
    path: "/job-assist",
    component: JobAssist,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

createApp(App).use(router).mount("#app");
