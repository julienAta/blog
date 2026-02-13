import { useParams, Link } from 'react-router-dom'
import { useCollection } from '../hooks/useCollection'
import PostCard from '../components/PostCard'

export default function CategoryPage() {
  const { category } = useParams()
  const { items: posts, loading } = useCollection('posts')

  const categoryPosts = posts
    .filter(p => p.category?.toLowerCase() === category)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20 animate-pulse">
        <div className="h-8 bg-stone-200 rounded w-1/4 mb-8" />
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-4">
              <div className="h-48 bg-stone-200 rounded-xl" />
              <div className="h-4 bg-stone-200 rounded w-3/4" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/" className="text-xs font-semibold text-stone-400 hover:text-amber-600 transition-colors uppercase tracking-widest">
        ← Back
      </Link>

      <div className="mt-6 mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-stone-900">
          {categoryName}<span className="text-amber-500">.</span>
        </h1>
        <p className="mt-3 text-lg text-stone-500">
          {categoryPosts.length} {categoryPosts.length === 1 ? 'essay' : 'essays'}
        </p>
      </div>

      {categoryPosts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-400 text-lg">No essays in this category yet.</p>
          <Link to="/" className="mt-4 inline-block text-amber-600 font-semibold hover:text-amber-700">
            Browse all essays →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {categoryPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
