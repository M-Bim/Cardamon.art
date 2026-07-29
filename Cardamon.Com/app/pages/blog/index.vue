<script setup lang="ts">
const posts = [
  { slug: 'my-blog-post', title: 'My Blog Post', description: 'This is a description of my blog post.' },
  { slug: 'another-blog-post', title: 'Another Blog Post', description: 'This is a description of another blog post.' }
]
</script>

<template>
  <div>
    <h2 class="card-title text-center">Blog</h2>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>