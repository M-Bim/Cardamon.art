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
  const posts: Record<string, { date?: string; title: string; description: string; slug: string }> = {
    'my-blog-post': { title: 'My Blog Post', description: 'This is the content of my blog post.', slug: 'my-blog-post' },
    'another-blog-post': {  title: 'Another Blog Post', description: 'This is another blog post.', slug: 'another-blog-post' },
    'black-people-be-like':{ title: 'Black people be like', description: 'Black people be like', slug: 'black-people-be-like' }
  }

  // 3. Look up the specific blog post in the database
  const matchedBlogPost = posts[slug]

  // 4. Return the data, or a 404 error if it isn't found
  if (!matchedBlogPost) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Blog post not found',
    })
  }

  return matchedBlogPost
})
