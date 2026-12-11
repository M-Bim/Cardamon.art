export default defineEventHandler(async (event) => {
  // 1. Grab the slug parameter sent by the frontend URL
  const slug = getRouterParam(event, 'slug')

  if (!slug || Array.isArray(slug)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid or missing slug parameter',
    })
  }

  // 2. Simulate a database of videos
  const animations: Record<string, { date?: string; title: string; description: string; slug: string }> = {
    'my-video': { title: 'My Video', description: 'This is the content of my video.', slug: 'my-video' },
    'another-video': {  title: 'Another Video', description: 'This is another video.', slug: 'another-video' }
  }

  // 3. Look up the specific video in the database
  const matchedVideo = animations[slug]

  // 4. Return the data, or a 404 error if it isn't found
  if (!matchedVideo) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Video not found',
    })
  }

  return matchedVideo
})
