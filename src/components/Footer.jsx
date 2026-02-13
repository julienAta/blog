import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-100 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-black tracking-tighter text-stone-900">
              THE BLOG<span className="text-amber-500">.</span>
            </h3>
            <p className="mt-3 text-sm text-stone-500 leading-relaxed">
              Thoughtful essays on technology, culture, creativity, and the human condition. 
              No hot takes. No listicles. Just honest writing.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-4">Categories</h4>
            <div className="flex flex-col gap-2">
              {['Philosophy', 'Technology', 'Personal', 'Culture', 'Lifestyle'].map(cat => (
                <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="text-sm text-stone-600 hover:text-amber-600 transition-colors">
                  {cat}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-4">Stay in touch</h4>
            <p className="text-sm text-stone-500 mb-4">Get new essays delivered to your inbox. No spam, unsubscribe anytime.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button className="px-4 py-2 text-sm font-semibold bg-stone-900 text-white rounded-lg hover:bg-amber-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-stone-200 text-center">
          <p className="text-xs text-stone-400">© 2026 The Blog. Made with thought and care.</p>
        </div>
      </div>
    </footer>
  )
}
