import api from "@/core/app/api";
import { defineStore } from "pinia";
import router from "@/router";
import { isDevelopment } from "@/core/utils/common.util";
import jwtServices from "@/core/app/jwt";
import { useLoader } from "../app/loader.store";
import endpoints from "@/core/app/endpoints";
import type { LoginDetails, UserDetail } from "shared-types";

export const useAuth = defineStore("auth", {
  state: () => ({
    loginDetails: {} as LoginDetails,
    isAuthenticated: false,
    user: {} as UserDetail,
    loginError: false,
  }),

  getters: {
    getLoginDetails(state) {
      return state.loginDetails;
    },
    getLoginError(state) {
      return state.loginError;
    },
  },

  actions: {
    async login() {
      const loaderStore = useLoader();
      loaderStore.start("login");
      await api
        .post(endpoints.auth.login, this.loginDetails)
        .then((response) => {
          loaderStore.stop("login");
          if (isDevelopment()) {
            jwtServices.setToken(response.data.data[0].access);
            jwtServices.setRefreshToken(response.data.data[0].refresh);
          }
          this.isAuthenticated = true;
          router.push({ name: "dashboard" });
        })
        .catch(() => {
          loaderStore.stop("login");
          this.isAuthenticated = false;
          this.hasLoginError();
        });
    },
    async getUser() {
      const loaderStore = useLoader();
      loaderStore.start("getUser");
      await api
        .get(endpoints.user.self)
        .then((e) => {
          this.user = e.data.data;
          loaderStore.stop("getUser");
          this.isAuthenticated = true;
        })
        .catch(() => {
          this.user = {} as UserDetail;
          loaderStore.stop("getUser");
          this.isAuthenticated = false;
        });
    },

    async logout() {
      const loaderStore = useLoader();
      loaderStore.start("logout");
      await api
        .post(endpoints.auth.logout)
        .then(() => {
          this.isAuthenticated = false;
          router.push({ name: "login" });
          loaderStore.stop("logout");
          if (isDevelopment()) {
            jwtServices.destroyToken();
          }
        })
        .catch((e) => {
          console.log(e);
        });
    },
    hasLoginError(status: boolean = true) {
      if (status) {
        this.loginError = true;
        setTimeout(() => {
          this.loginError = false;
        }, 5000);
      }
    },
  },
});
