import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md'
    }),
    posts: defineCollection({
      type: 'page',
      source: 'posts/*.md'
    }),
    art: defineCollection({
      type: 'page',
      source: 'art/*.md'
    })
  }
})
