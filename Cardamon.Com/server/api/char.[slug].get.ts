export default defineEventHandler(async (event) => {
  // 1. Grab the slug parameter sent by the frontend URL
  const slug = getRouterParam(event, 'slug')

  if (!slug || Array.isArray(slug)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid or missing slug parameter',
    })
  }

  // 2. Simulate a database of products
  const characters: Record<string, { name: string; age: number; description: string; birthday: string; imageSrc: string; slug: string }> = {
    'Cardamon': { name: 'Cardamon', age: 18, description: 'This is the content of my blog post.', birthday: 'June', imageSrc: '/images/cardamon.jpg', slug: 'Cardamon' },
    'Nattani': { name: 'Nattani', age: 31, description: 'This is another blog post.', birthday: 'October', imageSrc: '/images/nattani.jpg', slug: 'Nattani' }
  }

  // 3. Look up the specific blog post in the database
  const matchedCharPost = characters[slug]

  // 4. Return the data, or a 404 error if it isn't found
  if (!matchedCharPost) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Character not found',
    })
  }

  return matchedCharPost
})
