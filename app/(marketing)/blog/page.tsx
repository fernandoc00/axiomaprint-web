import { Metadata } from "next"
import Link from "next/link"
import { getAllPosts, getAllCategories, getAllTags } from "@/lib/blog"
import { Calendar, Clock, User, ArrowRight, Tag, Search } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog | Axiomaprint - Recursos y Consejos para Imprentas",
  description: "Artículos, guías y recursos para ayudarte a gestionar y hacer crecer tu imprenta. Consejos de expertos en digitalización y gestión.",
}

export default function BlogPage() {
  const posts = getAllPosts()
  const categories = getAllCategories()
  const tags = getAllTags()

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Blog & Recursos
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Consejos, guías y mejores prácticas para transformar y hacer crecer tu imprenta
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {featuredPost && (
              <article className="mb-12">
                <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  {featuredPost.image && (
                    <div className="h-64 bg-gradient-to-br from-blue-100 to-indigo-100"></div>
                  )}
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800">
                        {featuredPost.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(featuredPost.date).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {featuredPost.readingTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Leer más
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )}

            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-gray-900">Artículos recientes</h2>
              {recentPosts.map((post) => (
                <article key={post.slug} className="group">
                  <div className="rounded-lg border border-gray-200 bg-white p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString('es-ES')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-xs text-gray-500"
                          >
                            <Tag className="h-3 w-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Leer más →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {posts.length > 7 && (
              <div className="mt-12 text-center">
                <button className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition-colors">
                  Cargar más artículos
                </button>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Search className="h-5 w-5" />
                Buscar
              </h3>
              <input
                type="search"
                placeholder="Buscar artículos..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Categorías
              </h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/blog/categoria/${category.toLowerCase().replace(/ /g, '-')}`}
                      className="flex items-center justify-between text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <span>{category}</span>
                      <span className="text-sm text-gray-400">
                        {posts.filter(p => p.category === category).length}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Etiquetas populares
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 15).map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${tag}`}
                    className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">
                Newsletter
              </h3>
              <p className="text-sm text-blue-100 mb-4">
                Recibe nuestros mejores consejos directamente en tu inbox
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full rounded-lg border-0 px-4 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-gray-50 transition-colors"
                >
                  Suscribirme
                </button>
              </form>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                ¿Necesitas ayuda?
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Nuestro equipo de expertos está listo para ayudarte a digitalizar tu imprenta
              </p>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Solicitar demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}