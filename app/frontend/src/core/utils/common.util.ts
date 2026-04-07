export const isDevelopment = () => {
  return import.meta.env.VITE_ENV === "development";
};

export const isProduction = () => {
  return import.meta.env.VITE_ENV === "production";
};
