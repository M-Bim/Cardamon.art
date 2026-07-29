<template>
  <!--characters-->
  <div>
    <h1 class="text-3xl font-bold mb-4 text-center">Characters</h1>
    <div class="grid grid-cols-2 gap-2 mb-8">
      <div v-for="char in chars" :key="char.slug">
        <NuxtLink :to="`/characters/${char.slug}`" class="card bg-base-100 shadow-lg hover:shadow-md transition-shadow block">
          <figure class="px-2 pt-2">
            <NuxtImg
              :src="char.imageSrc"
              :alt="char.title"
              class="rounded-xl"
              width="100"
              height="100"
            />
          </figure>
          <div class="card-body items-center text-center">
            <h2 class="card-title">{{ char.title }}</h2>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const chars = [
  {
    slug: 'cardamon',
    title: 'Cardamon',
    description: 'Profile for Cardamon.',
    imageSrc: '/images/coww.jpg',
  },
  {
    slug: 'nattani',
    title: 'Nattani',
    description: 'Profile for Nattani.',
    imageSrc: '/images/coww.jpg',
  },
  {
    slug: 'sakura',
    title: 'Sakura',
    description: 'Profile for Sakura.',
    imageSrc: '/images/coww.jpg',
  },
  {
    slug: 'sakura2',
    title: 'Sakura2',
    description: 'Profile for Sakura2.',
    imageSrc: '/images/coww.jpg',
  }
]
</script>
