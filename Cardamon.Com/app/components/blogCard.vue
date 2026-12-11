<script setup lang="ts">
// Define a proper TypeScript type for the blog prop
interface Blog {
  title: string
  description: string
  date: string
}

const props = defineProps<{ blog: Blog }>()
</script>

<template>
  <div class="card w-96 bg-base-100 card-xs shadow-sm">
  <div class="card-body">
    <h2 class="card-title">{{ blog.title }}</h2>
    <p>{{ blog.date }}</p>
    <p>{{ blog.description }}</p>
  </div>
</div>
</template>

