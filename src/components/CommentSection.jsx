import { useCollection } from '../hooks/useCollection'
import { useState } from 'react'

export default function CommentSection({ postSlug }) {
  const { items: comments, loading, create } = useCollection('comments')
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const postComments = comments
    .filter(c => c.postSlug === postSlug)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !content.trim()) return
    setSubmitting(true)
    await create({
      postSlug,
      author: name.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString().split('T')[0]
    })
    setName('')
    setContent('')
    setSubmitting(false)
  }

  return (
    <section className="mt-16 pt-12 border-t border-stone-200">
      <h3 className="text-2xl font-black tracking-tight text-stone-900 mb-8">
        Comments {postComments.length > 0 && <span className="text-stone-400 font-normal text-lg">({postComments.length})</span>}
      </h3>

      {/* Comment form */}
      <form onSubmit={handleSubmit} className="mb-12 bg-white rounded-xl border border-stone-200 p-6">
        <h4 className="text-sm font-semibold text-stone-700 mb-4">Leave a comment</h4>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-stone-50"
        />
        <textarea
          placeholder="What are your thoughts?"
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={4}
          className="w-full px-4 py-2.5 text-sm border border-stone-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-stone-50 resize-none"
        />
        <button
          type="submit"
          disabled={submitting || !name.trim() || !content.trim()}
          className="px-5 py-2.5 text-sm font-semibold bg-stone-900 text-white rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {submitting ? 'Posting...' : 'Post comment'}
        </button>
      </form>

      {/* Comments list */}
      {loading ? (
        <div className="text-sm text-stone-400">Loading comments...</div>
      ) : postComments.length === 0 ? (
        <p className="text-sm text-stone-400 italic">No comments yet. Be the first to share your thoughts.</p>
      ) : (
        <div className="space-y-6">
          {postComments.map(comment => (
            <div key={comment.id} className="flex gap-4">
              <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700 shrink-0">
                {comment.author?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-stone-800">{comment.author}</span>
                  <span className="text-xs text-stone-400">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
