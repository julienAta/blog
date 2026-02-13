import { useCollection } from '../hooks/useCollection'
import FeaturedPost from '../components/FeaturedPost'
import PostCard from '../components/PostCard'

export default function HomePage() {
  const { items: posts, loading } = useCollection('posts')

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="animate-pulse space-y-8">
          <div className="h-80 bg-stone-200 rounded-2xl" />
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <div className="h-48 bg-stone-200 rounded-xl" />
                <div className="h-4 bg-stone-200 rounded w-3/4" />
                <div className="h-4 bg-stone-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const sortedPosts = [...posts].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  const featuredPost = sortedPosts.find(p => p.featured)
  const otherPosts = sortedPosts.filter(p => p.id !== featuredPost?.id)

  return (
    <div>
      {/* Hero section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-3">Welcome</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight text-stone-900">
            Thoughtful writing on things that matter<span className="text-amber-500">.</span>
          </h1>
          <p className="mt-4 text-lg text-stone-500 leading-relaxed">
            Essays on technology, culture, creativity, and the human condition. No hot takes. No listicles. Just honest words.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-6">Featured</p>
          <FeaturedPost post={featuredPost} />
        </section>
      )}

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <hr className="border-stone-200" />
      </div>

      {/* Latest posts grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-8">Latest Essays</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {otherPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-stone-900 rounded-2xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
            Never miss an essay<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 text-stone-400 max-w-md mx-auto">
            Join readers who get new posts delivered directly. No spam, no noise — just thoughtful writing.
          </p>
          <div className="mt-8 flex gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 text-sm bg-stone-800 text-white border border-stone-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-stone-500"
            />
            <button className="px-6 py-3 text-sm font-semibold bg-amber-500 text-stone-900 rounded-lg hover:bg-amber-400 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
