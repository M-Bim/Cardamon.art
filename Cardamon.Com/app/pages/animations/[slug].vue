<script setup>
import AniVid from '~/components/aniVid.vue';

// THIS IS FOR THE ANIMATION
// 1. Get the current route information
const route = useRoute()

// 2. Extract the slug parameter from the URL (e.g., "nike-air-max")
const blogSlug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug

// 3. Fetch data from your backend API using the slug
const { data: animationData, error } = await useFetch(() => `/api/animation/${blogSlug}`)
</script>

<template>
  <main class="container">
    <!-- Show an error if the shoe doesn't exist in your backend -->
    
    <div v-if="error">
      <div class="card w-96 bg-base-100 card-xs shadow-sm">
        <div class="card-body">
          <h1 class="card-title">Video post not found</h1>
          <NuxtLink to="/">Back to Home</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Pass the fetched data directly into your component -->
    <div v-else-if="animationData">
      <AniVid :animations="animationData" />
    </div>
  </main>
</template>
