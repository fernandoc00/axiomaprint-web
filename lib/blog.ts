import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  category: string
  readingTime: string
  tags: string[]
  image?: string
  content?: string
}

export function getPostSlugs() {
  try {
    if (!fs.existsSync(postsDirectory)) {
      return []
    }
    return fs.readdirSync(postsDirectory).filter(file => file.endsWith('.mdx'))
  } catch {
    return []
  }
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const realSlug = slug.replace(/\.mdx$/, '')
    const fullPath = path.join(postsDirectory, `${realSlug}.mdx`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const stats = readingTime(content)

    return {
      slug: realSlug,
      title: data.title || 'Sin título',
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || '',
      author: data.author || 'Equipo Axiomaprint',
      category: data.category || 'General',
      readingTime: stats.text,
      tags: data.tags || [],
      image: data.image,
      content
    }
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error)
    return null
  }
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs()
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1))
  return posts
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter(post => post.category === category)
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter(post => post.tags.includes(tag))
}

export function getRecentPosts(count: number = 3): Post[] {
  return getAllPosts().slice(0, count)
}

export function getRelatedPosts(slug: string, count: number = 3): Post[] {
  const currentPost = getPostBySlug(slug)
  if (!currentPost) return []

  return getAllPosts()
    .filter(post => post.slug !== slug)
    .filter(post =>
      post.category === currentPost.category ||
      post.tags.some(tag => currentPost.tags.includes(tag))
    )
    .slice(0, count)
}

export function getAllCategories(): string[] {
  const posts = getAllPosts()
  const categories = new Set(posts.map(post => post.category))
  return Array.from(categories)
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tags = new Set(posts.flatMap(post => post.tags))
  return Array.from(tags)
}