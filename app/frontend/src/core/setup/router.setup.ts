import router from "@/router";
import type { App } from "vue";

const setupRouter = (app: App) => {
  router.beforeEach(async (to, from, next) => {
    // Route logic
    next();
  });
  app.use(router);
};

export default setupRouter;
