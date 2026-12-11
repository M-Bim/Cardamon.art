<script setup lang="ts">
const arts = [
  {
    slug: 'art1',
    title: 'Art 1',
    description: 'Description for Art 1.',
    imageSrc: '/images/cardButt.png',
  },
  {
    slug: 'art2',
    title: 'Art 2',
    description: 'Description for Art 2.',
    imageSrc: '/images/cardButt.png',
  },
  {
    slug: 'sakura',
    title: 'Sakura',
    description: 'Profile for Sakura.',
    imageSrc: '/images/cardButt.png',
  },
  {
    slug: 'sakura2',
    title: 'Sakura2',
    description: 'Profile for Sakura2.',
    imageSrc: '/images/cardButt.png',
  }
]
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-4 text-center">Art</h1>
    <div class="grid grid-cols-3 gap-2 mb-8">
      <div v-for="art in arts" :key="art.slug">
       
        <NuxtLink :to="`/art/${art.slug}`" class="card bg-base-100 shadow-lg hover:shadow-md transition-shadow block">
          <figure class="px-2 pt-2">
            <NuxtImg
              :src="art.imageSrc"
              :alt="art.title"
                class="rounded-xl w-50 h-15 object-cover object-[14%_15%]"
              
            />
          </figure>
          <div class="card-body items-center text-center">
            <h2 class="card-title">{{ art.title }}</h2>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>