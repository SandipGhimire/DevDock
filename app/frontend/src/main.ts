import "@/assets/css/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";

//Setup
import setupRouter from "./core/setup/router.setup";

const initApp = () => {
  const app = createApp(App);

  app.use(createPinia());

  setupRouter(app);

  app.mount("#app");
};

initApp();
