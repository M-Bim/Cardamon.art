export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug || Array.isArray(slug)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid or missing slug parameter',
    })
  }

  const arts: Record<string, { title: string; date: number; description: string; imageSrc: string; slug: string }> = {
    'art1': {
      title: 'Art 1',
      date: 2023,
      description: 'This is the content of my art piece.',
      imageSrc: '/images/cardamon.jpg',
      slug: 'art1',
    },
    'art2': {
      title: 'Art 2',
      date: 2023,
      description: 'This is another art piece.',
      imageSrc: '/images/nattani.jpg',
      slug: 'art2',
    },
  }

  const matchedArt = arts[slug]

  if (!matchedArt) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Art not found',
    })
  }

  return matchedArt
})
