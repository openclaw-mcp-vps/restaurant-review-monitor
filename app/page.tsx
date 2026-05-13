export default function Page() {
  const faqs = [
    {
      q: 'Which platforms does it monitor?',
      a: 'Google, Yelp, and TripAdvisor are supported out of the box, with more platforms coming soon.'
    },
    {
      q: 'How quickly do I get alerted for negative reviews?',
      a: 'Alerts are sent within minutes via email or SMS as soon as a negative review is detected.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. No contracts, no commitments. Cancel your subscription at any time from your account dashboard.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-sm font-medium border border-[#30363d]">
          Review Intelligence for Restaurants
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Monitor restaurant reviews<br />across all platforms
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Aggregate reviews from Google, Yelp, and TripAdvisor. Get instant alerts for negative feedback and respond faster with AI-generated templates.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Monitoring — $10/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🔔', title: 'Instant Alerts', desc: 'Get notified within minutes when a negative review appears.' },
            { icon: '📊', title: 'Sentiment Analysis', desc: 'Understand review trends with automated sentiment scoring.' },
            { icon: '✍️', title: 'AI Responses', desc: 'Reply faster with AI-crafted response templates.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$10<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything you need to protect your reputation</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Monitor Google, Yelp & TripAdvisor',
              'Real-time negative review alerts',
              'AI-generated response templates',
              'Sentiment trend dashboard',
              'Email & SMS notifications',
              'Cancel anytime'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e]">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Restaurant Review Monitor. All rights reserved.
      </footer>
    </main>
  )
}
