import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <Link to={`/post/${post.slug}`} className="group block">
      <article>
        <div className="aspect-[16/10] overflow-hidden rounded-xl bg-stone-200 mb-4">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-600">{post.category}</span>
          <span className="text-stone-300">·</span>
          <span className="text-xs text-stone-400">{post.readTime}</span>
        </div>
        <h3 className="text-xl font-bold leading-snug text-stone-900 group-hover:text-amber-600 transition-colors">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-stone-500 leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-stone-300 flex items-center justify-center text-[10px] font-bold text-stone-600">
            {post.author?.split(' ').map(n => n[0]).join('')}
          </div>
          <p className="text-xs text-stone-500">{post.author}</p>
          <span className="text-stone-300">·</span>
          <p className="text-xs text-stone-400">{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
        </div>
      </article>
    </Link>
  )
}
