// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },

   css: ['~/assets/css/main.css'],
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  modules: [
    "nuxt-studio",
    "@nuxt/content",
    "@nuxt/image",
    "@vue-player/nuxt",
  ],

  studio: {
    repository: {
      provider: "github",
      owner: "M-Bim",
      repo: "Cardamon.art",
      branch: "main",
    },
  },
});