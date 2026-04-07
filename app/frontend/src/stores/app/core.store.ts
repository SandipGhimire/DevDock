import { defineStore } from "pinia";

export const useCore = defineStore("core", {
  state: () => ({
    sidebarOpen: true,
  }),

  getters: {
    isSidebarOpen(state) {
      return state.sidebarOpen;
    },
  },

  actions: {
    setSidebarStatus(value: boolean) {
      this.sidebarOpen = value;
    },
  },
});
