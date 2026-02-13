import { useParams, Link } from 'react-router-dom'
import { useCollection } from '../hooks/useCollection'
import CommentSection from '../components/CommentSection'
import PostCard from '../components/PostCard'

export default function PostPage() {
  const { slug } = useParams()
  const { items: posts, loading } = useCollection('posts')

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 animate-pulse space-y-6">
        <div className="h-6 bg-stone-200 rounded w-1/3" />
        <div className="h-12 bg-stone-200 rounded w-2/3" />
        <div className="h-80 bg-stone-200 rounded-2xl" />
        <div className="space-y-3">
          <div className="h-4 bg-stone-200 rounded" />
          <div className="h-4 bg-stone-200 rounded" />
          <div className="h-4 bg-stone-200 rounded w-3/4" />
        </div>
      </div>
    )
  }

  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-black text-stone-900 mb-4">Post not found</h1>
        <p className="text-stone-500 mb-8">The essay you're looking for doesn't exist.</p>
        <Link to="/" className="text-amber-600 font-semibold hover:text-amber-700">← Back to home</Link>
      </div>
    )
  }

  // Get related posts (same category, excluding current)
  const relatedPosts = posts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 2)

  // Format content into paragraphs
  const paragraphs = post.content?.split('\n\n').filter(p => p.trim()) || []

  return (
    <div>
      {/* Article header */}
      <article className="max-w-3xl mx-auto px-6 pt-12">
        <Link to="/" className="text-xs font-semibold text-stone-400 hover:text-amber-600 transition-colors uppercase tracking-widest">
          ← Back
        </Link>

        <div className="mt-6 flex items-center gap-3 mb-4">
          <Link to={`/category/${post.category?.toLowerCase()}`} className="text-xs font-semibold uppercase tracking-widest text-amber-600 hover:text-amber-700">
            {post.category}
          </Link>
          <span className="text-stone-300">·</span>
          <span className="text-xs text-stone-400">{post.readTime}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight text-stone-900">
          {post.title}
        </h1>

        <p className="mt-4 text-xl text-stone-500 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-8 flex items-center gap-4 pb-8 border-b border-stone-200">
          <div className="w-11 h-11 rounded-full bg-stone-200 flex items-center justify-center text-sm font-bold text-stone-600">
            {post.author?.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-800">{post.author}</p>
            <p className="text-xs text-stone-400">
              {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </article>

      {/* Cover image */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="aspect-[2/1] overflow-hidden rounded-2xl bg-stone-200">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-6">
        <div className="prose-custom">
          {paragraphs.map((p, i) => {
            if (p.startsWith('---')) {
              return <hr key={i} className="my-10 border-stone-200" />
            }
            // Handle italic text wrapped in *
            const formatted = p.replace(/\*(.*?)\*/g, '<em>$1</em>')
            // Handle text starting with > as blockquote
            if (p.startsWith('>')) {
              return (
                <blockquote
                  key={i}
                  className="my-8 pl-6 border-l-4 border-amber-400 text-lg italic text-stone-600"
                  dangerouslySetInnerHTML={{ __html: formatted.slice(1).trim() }}
                />
              )
            }
            return (
              <p
                key={i}
                className="text-lg leading-relaxed text-stone-700 mb-6"
                dangerouslySetInnerHTML={{ __html: formatted }}
              />
            )
          })}
        </div>

        {/* Tags */}
        {post.tags && (
          <div className="mt-12 pt-8 border-t border-stone-200 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-stone-400 mr-2">Tagged:</span>
            {post.tags.split(',').map(tag => (
              <span key={tag} className="px-3 py-1 text-xs font-medium bg-stone-100 text-stone-600 rounded-full">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Comments */}
        <CommentSection postSlug={post.slug} />
      </article>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 mt-8">
          <hr className="border-stone-200 mb-12" />
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-8">More in {post.category}</p>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map(p => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
