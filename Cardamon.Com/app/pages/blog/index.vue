<script setup lang="ts">
const posts = [
  { slug: 'my-blog-post', date: '8-7-2026', title: 'My Blog Post', description: 'This is a description of my blog post.' },
  { slug: 'another-blog-post', date: '8-7-2026', title: 'Another Blog Post', description: 'This is a description of another blog post.' },
  { slug: 'black-people-be-like', date: '8-7-2026', title: 'Black people be like', description: 'This is a description of Black people be like.' }
]
</script>

<template>
  <div>
    <h1 class="card-title text-center">Blog</h1>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <NuxtLink :to="`/blog/${post.slug}`">
          <h2>{{ post.title }}</h2>
          <p>{{ post.date }}</p>
          <p>{{ post.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>