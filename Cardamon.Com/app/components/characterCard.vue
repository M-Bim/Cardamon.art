<template>
   
  <div class="grid grid-cols-6 grid-rows-6 gap-4 container mx-auto p-4 justify-center">
      <div class="col-span-2 row-span-12 bg-amber-400 text-black">{{ character.imageSrc }}</div>
      <div class="col-start-3 bg-blue-300 text-black">{{ character.name }}</div>
      <div class="row-span-5 col-start-3 row-start-2 bg-blue-100 text-black">
        <article>
        {{ character.age }}
        {{ character.birthday }}
        {{ character.description }}
        </article>
      </div>
  </div>
    <NuxtLink to="/characters">Go Back</NuxtLink>
    
</template>

<script setup lang="ts">
interface Character {
  name: string
  age: number
  description: string
  birthday: string
  imageSrc: string
}

const props = defineProps<{ character: Character }>()
</script>
