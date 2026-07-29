export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug || Array.isArray(slug)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid or missing slug parameter',
    })
  }

  const characters: Record<string, { name: string; age: number; description: string; birthday: string; imageSrc: string; slug: string }> = {
    'cardamon': {
      name: 'Cardamon',
      age: 18,
      description: 'This is the content of my character profile.',
      birthday: 'June',
      imageSrc: '/images/cardamon.jpg',
      slug: 'cardamon',
    },
    'nattani': {
      name: 'Nattani',
      age: 31,
      description: 'This is another character profile.',
      birthday: 'October',
      imageSrc: '/images/nattani.jpg',
      slug: 'nattani',
    },
  }

  const matchedCharacter = characters[slug]

  if (!matchedCharacter) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Character not found',
    })
  }

  return matchedCharacter
})
