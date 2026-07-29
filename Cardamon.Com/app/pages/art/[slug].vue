
<script setup>
// 1. Get the current route information
const route = useRoute()

// 2. Extract the slug parameter from the URL (e.g., "nike-air-max")
const artSlug = route.params.slug

// 3. Fetch data from your backend API using the slug
const { data: artData, error } = await useFetch(`/api/${artSlug}`)
</script>

<template>
  <main class="container">
    <!-- Show an error if the shoe doesn't exist in your backend -->
    
    <div v-if="error">
      <div class="card w-96 bg-base-100 card-xs shadow-sm">
        <div class="card-body">
          <h1 class="card-title">Artwork not found</h1>
          <NuxtLink to="/art">Back to Home</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Pass the fetched data directly into your component -->
    <div v-else-if="artData">
      <artCard :art="artData" />
    </div>
  </main>
</template>

