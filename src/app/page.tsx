'use client'

import { useState } from 'react'

const features = [
  { icon: '📄', title: 'Contract Review', desc: 'Understand any contract clause in plain English. Spot risky terms before you sign.' },
  { icon: '👥', title: 'Employment Law', desc: 'Navigate hiring, termination, classification, and compliance with confidence.' },
  { icon: '🔒', title: 'GDPR & Privacy', desc: 'Get clarity on data protection obligations, cookie consent, and breach response.' },
  { icon: '🏢', title: 'Incorporation Guide', desc: 'Choose the right structure (LLC, C-Corp, S-Corp) for your goals and tax situation.' },
  { icon: '⚖️', title: 'IP Protection', desc: 'Understand trademarks, copyrights, NDAs, and how to protect your ideas.' },
  { icon: '💰', title: 'Founder Agreements', desc: 'Structure equity, vesting, and co-founder agreements that protect everyone.' },
]

const steps = [
  { num: '01', title: 'Ask your question', desc: 'Type any legal question in plain English — no legal jargon required.' },
  { num: '02', title: 'Get instant clarity', desc: 'Our AI delivers a clear, actionable answer in seconds, not days.' },
  { num: '03', title: 'Act with confidence', desc: 'Move forward with your business knowing you understand the legal landscape.' },
]

const plans = [
  { name: 'Starter', price: '$29', period: '/month', desc: 'For solo founders and freelancers', features: ['50 questions/month', 'Contract review', 'Email summaries', 'Basic document library'], cta: 'Start free trial', featured: false },
  { name: 'Growth', price: '$79', period: '/month', desc: 'For small teams and growing companies', features: ['Unlimited questions', 'All legal topics', 'Document drafting', 'Priority support', 'Team seats (up to 5)'], cta: 'Start free trial', featured: true },
  { name: 'Enterprise', price: 'Custom', period: '', desc: 'For larger organizations', features: ['Unlimited everything', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'SSO & audit logs'], cta: 'Contact sales', featured: false },
]

const sampleQuestions = [
  'What should I include in an NDA with a contractor?',
  'Do I need to register for GDPR if I have EU customers?',
  'What\'s the difference between an employee and a contractor?',
  'Should I form an LLC or C-Corp for my startup?',
]

export default function Home() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [asked, setAsked] = useState(false)

  async function handleAsk(q?: string) {
    const query = q || question
    if (!query.trim()) return
    setQuestion(query)
    setLoading(true)
    setAsked(true)
    try {
      const res = await fetch('/api/counsel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query })
      })
      const data = await res.json()
      setAnswer(data.answer || 'Unable to get a response. Please try again.')
    } catch {
      setAnswer('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">C</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">CounselAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Sign in</button>
            <button className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Get started</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-24 pb-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
            AI-powered legal guidance for businesses
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
            Legal clarity.<br />
            <span className="text-indigo-600">Without the billable hours.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            CounselAI gives small businesses instant, plain-language answers on contracts, employment law, GDPR, and incorporation — for less than the cost of one hour with a lawyer.
          </p>
          
          {/* Chat widget */}
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-lg p-6 text-left">
            <p className="text-sm font-medium text-slate-500 mb-3">Ask a legal question</p>
            <div className="flex gap-3">
              <input
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAsk()}
                placeholder="e.g. Do I need a privacy policy for my SaaS?"
                className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-400"
              />
              <button
                onClick={() => handleAsk()}
                disabled={loading}
                className="bg-indigo-600 text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {loading ? 'Thinking...' : 'Ask CounselAI'}
              </button>
            </div>
            
            {/* Sample questions */}
            {!asked && (
              <div className="mt-4">
                <p className="text-xs text-slate-400 mb-2">Try asking:</p>
                <div className="flex flex-wrap gap-2">
                  {sampleQuestions.map(q => (
                    <button
                      key={q}
                      onClick={() => handleAsk(q)}
                      className="text-xs bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {answer && (
              <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">C</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{answer}</p>
                </div>
                <p className="text-xs text-slate-400 mt-3">This is general information, not legal advice. Consult a licensed attorney for your specific situation.</p>
              </div>
            )}
          </div>
          
          <p className="text-sm text-slate-400 mt-6">No credit card required · 14-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-slate-100 py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-slate-500 mb-8">Trusted by 2,000+ founders and small business owners</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "Saved us $4,000 in lawyer fees just reviewing our contractor agreements.", author: "Sarah K., Founder" },
              { quote: "Finally understand what I'm agreeing to. CounselAI paid for itself the first week.", author: "Marcus T., SMB Owner" },
              { quote: "Our GDPR compliance went from a mystery to a checklist. Game changer.", author: "Priya M., SaaS Founder" },
            ].map(t => (
              <div key={t.author} className="text-left">
                <p className="text-slate-700 text-sm leading-relaxed mb-3">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-xs text-slate-400 font-medium">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Every legal question your business faces</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">From day-one paperwork to scaling compliance — CounselAI has you covered.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="p-6 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-indigo-700 transition-colors">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-4">From question to clarity in seconds</h2>
          <p className="text-slate-500 text-lg mb-16">No intake forms. No scheduling. No waiting.</p>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map(s => (
              <div key={s.num} className="text-center">
                <div className="text-5xl font-bold text-indigo-100 mb-4">{s.num}</div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
          <p className="text-slate-500 text-lg mb-16">Less than one hour of a lawyer&apos;s time. Every month.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(p => (
              <div key={p.name} className={`rounded-2xl p-8 text-left flex flex-col ${p.featured ? 'bg-indigo-600 text-white ring-4 ring-indigo-200' : 'border border-slate-200 bg-white'}`}>
                <div className="mb-6">
                  <p className={`text-sm font-medium mb-1 ${p.featured ? 'text-indigo-200' : 'text-slate-500'}`}>{p.name}</p>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-4xl font-bold">{p.price}</span>
                    <span className={`text-sm mb-1 ${p.featured ? 'text-indigo-200' : 'text-slate-400'}`}>{p.period}</span>
                  </div>
                  <p className={`text-sm ${p.featured ? 'text-indigo-200' : 'text-slate-500'}`}>{p.desc}</p>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className={p.featured ? 'text-indigo-200' : 'text-indigo-600'}>✓</span>
                      <span className={p.featured ? 'text-indigo-100' : 'text-slate-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl text-sm font-medium transition-colors ${p.featured ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'border border-slate-200 hover:bg-slate-50 text-slate-900'}`}>
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 bg-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Stop guessing. Start knowing.</h2>
          <p className="text-indigo-200 text-lg mb-10">Join 2,000+ business owners who get legal clarity every day — without the billable hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-medium hover:bg-indigo-50 transition-colors">Start your free trial</button>
            <button className="border border-indigo-400 text-white px-8 py-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors">See a demo</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-6 py-10 text-center">
        <p className="text-sm text-slate-400">© 2026 CounselAI. Not a law firm. Not legal advice. Just clarity.</p>
      </footer>
    </div>
  )
}
