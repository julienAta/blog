import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/" className="text-xs font-semibold text-stone-400 hover:text-amber-600 transition-colors uppercase tracking-widest">
        ← Back
      </Link>

      <div className="mt-8">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-stone-900">
          About<span className="text-amber-500">.</span>
        </h1>
      </div>

      <div className="mt-12 space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-stone-700 leading-relaxed">
              <strong className="font-bold">The Blog</strong> is a space for thoughtful, long-form writing about the things that matter. 
              Technology, culture, creativity, philosophy, and the small moments that make up a life.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed">
              In an internet drowning in hot takes, engagement bait, and content optimized for algorithms, 
              we wanted to build something different. A place where writers take their time. Where ideas get 
              the space they deserve. Where you can read something and actually <em>feel</em> it.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed">
              Every essay published here has been written with care, edited with intention, and shared 
              because we believe it adds something meaningful to the conversation.
            </p>
          </div>
          <div className="bg-stone-100 rounded-2xl p-6">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-4">The Rules</h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">01</span>
                No clickbait headlines
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">02</span>
                No listicles or "X ways to..."
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">03</span>
                No SEO-driven filler
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">04</span>
                No sponsored content
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">05</span>
                Only write what you'd want to read
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-stone-200" />

        <div>
          <h2 className="text-2xl font-black tracking-tight text-stone-900 mb-6">Our Writers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: 'Alex Chen', bio: 'Writes about philosophy, technology, and the intersection of both. Believes the best code is written after a long walk.', initials: 'AC' },
              { name: 'Maya Rodriguez', bio: 'Developer turned artist turned developer again. Explores creativity, learning, and why the best ideas come from unexpected places.', initials: 'MR' },
              { name: 'Jordan Ellis', bio: 'Personal essayist. Writes about memory, relationships, and the stories we tell ourselves. Prefers handwritten drafts.', initials: 'JE' },
              { name: 'Sam Okafor', bio: 'Cultural critic and urban observer. Interested in how spaces shape behavior and how communities form (and fall apart).', initials: 'SO' },
              { name: 'Priya Sharma', bio: 'Writes about food, craft, and the philosophy of doing things by hand in a digital world.', initials: 'PS' },
            ].map(writer => (
              <div key={writer.name} className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200">
                <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-sm font-bold text-white shrink-0">
                  {writer.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900">{writer.name}</h3>
                  <p className="text-sm text-stone-500 mt-1 leading-relaxed">{writer.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-stone-200" />

        <div className="bg-stone-900 rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-black tracking-tight text-white">
            Want to write for us<span className="text-amber-500">?</span>
          </h2>
          <p className="mt-3 text-stone-400 max-w-md mx-auto">
            We're always looking for new voices. If you have something to say and the patience to say it well, we'd love to hear from you.
          </p>
          <a
            href="mailto:hello@theblog.com"
            className="mt-6 inline-block px-6 py-3 text-sm font-semibold bg-amber-500 text-stone-900 rounded-lg hover:bg-amber-400 transition-colors"
          >
            Get in touch →
          </a>
        </div>
      </div>
    </div>
  )
}
