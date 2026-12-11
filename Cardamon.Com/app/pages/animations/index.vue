<script setup lang="ts">
const animations = [
  { slug: 'my-animation', date: '8-7-2026', title: 'My Animation', description: 'This is a description of my animation.' },
  { slug: 'another-animation', date: '8-7-2026', title: 'Another Animation', description: 'This is a description of another animation.' }
]
</script>

<template>
  <div>
    <h1 class="card-title text-center">Animations</h1>
    <ul>
      <li v-for="animation in animations" :key="animation.slug">
        <NuxtLink :to="`/animations/${animation.slug}`">
          <h2>{{ animation.title }}</h2>
          <p>{{ animation.date }}</p>
          <p>{{ animation.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>