import { defineStore } from "pinia";

export const useLoader = defineStore("loader", {
  state: () => ({
    loader: {} as Record<string, boolean>,
  }),

  getters: {
    isLoading(state) {
      return (key: string): boolean => {
        return state.loader[key] === true;
      };
    },
  },

  actions: {
    start(key: string) {
      if (!key) return;
      this.loader[key] = true;
    },

    stop(key: string) {
      if (!key) return;
      if (!(key in this.loader)) return;

      this.loader[key] = false;
    },
  },
});
