import { Link } from 'react-router-dom'

export default function FeaturedPost({ post }) {
  return (
    <Link to={`/post/${post.slug}`} className="group block">
      <article className="grid md:grid-cols-2 gap-8 items-center">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-stone-200">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="py-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-600">{post.category}</span>
            <span className="text-stone-300">·</span>
            <span className="text-xs text-stone-400">{post.readTime}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-stone-900 group-hover:text-amber-600 transition-colors">
            {post.title}
          </h2>
          <p className="mt-4 text-lg text-stone-500 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-stone-300 flex items-center justify-center text-xs font-bold text-stone-600">
              {post.author?.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="text-sm font-medium text-stone-700">{post.author}</p>
              <p className="text-xs text-stone-400">{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
