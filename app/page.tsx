import Link from "next/link";
import { CheckCircle, BookOpen, MessageSquare, Users, FileText, Mic, ArrowRight, Heart } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center"><BookOpen className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-gray-900 text-lg">SermonSuite</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#how-it-works" className="text-gray-600 hover:text-gray-900 text-sm">How It Works</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
            <Link href="/auth/sign-in" className="text-gray-600 hover:text-gray-900 text-sm">Sign In</Link>
            <Link href="/auth/sign-up" className="bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-800">Start Free Trial</Link>
          </div>
        </div>
      </nav>

      <section className="py-24 px-4 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            Purpose-built for small church pastors
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 text-balance">
            A full week of church content<br /><span className="text-purple-700">from one sermon text</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            SermonSuite knows your denomination, your Bible translation, and your church&apos;s voice. Input this week&apos;s scripture and key points — get your bulletin, social posts, discussion questions, and announcement copy in 10 minutes.
          </p>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-8 text-sm text-purple-800 max-w-2xl mx-auto">
            <strong>Not ChatGPT with a church prompt.</strong> SermonSuite knows the difference between Calvinist and Arminian framing, never mixes your ESV body text with an NIV quote, and after 4 weeks sounds like your church — not an AI.
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up" className="bg-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-purple-800 transition-colors flex items-center gap-2 justify-center">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#how-it-works" className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-gray-300 transition-colors">See How It Works</Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">14-day free trial · No credit card · Cancel anytime</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">The 5-8 hours/week problem</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">What pastors tell us</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  '"I spend more time on the bulletin than on sermon prep some weeks."',
                  '"Generic AI gives me motivational-speaker language. My congregation would cringe."',
                  '"I know I should post on social media. I just never have time after Sunday."',
                  '"Writing discussion questions takes an hour. Nobody uses them. I keep doing it."',
                  '"I&apos;m the pastor, secretary, and communications director of a 80-person church."',
                ].map((q, i) => (
                  <li key={i} className="italic text-gray-600">{q}</li>
                ))}
              </ul>
            </div>
            <div className="bg-purple-700 rounded-xl p-6">
              <h3 className="font-semibold text-purple-200 mb-3 text-sm uppercase tracking-wide">With SermonSuite (10 min/week)</h3>
              <ul className="space-y-3 text-sm">
                {[
                  "Bulletin copy — denominationally accurate, your translation, your tone",
                  "3-5 social media posts — pre-sized for Facebook and Instagram",
                  "Small group discussion questions — tied to this week's scripture",
                  "Volunteer/ministry email template — ready to personalize",
                  "Announcement slide copy — 2-3 announcements, formatted",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
                    <span className="text-purple-100">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600">Set up once. Use every week.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { step: "1", title: "Set Up Your Church Profile", desc: "Denomination, Bible translation preference (ESV, NIV, KJV, NASB…), tone (conversational, formal, liturgical), and current sermon series. Takes 10 minutes once." },
              { step: "2", title: "Input This Week's Sermon", desc: "Paste your scripture reference and 2-3 key points or themes. That's it. SermonSuite knows the rest." },
              { step: "3", title: "Get Your Content Package", desc: "In under 60 seconds: bulletin, social posts, discussion questions, email template, announcement copy. Review, tweak, copy, paste." },
            ].map((s) => (
              <div key={s.step} className="relative">
                <div className="w-10 h-10 bg-purple-700 text-white rounded-xl flex items-center justify-center text-lg font-bold mb-4">{s.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">What SermonSuite knows that ChatGPT doesn&apos;t</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
              {[
                "ESV vs NIV vs KJV — never mixes translations in the same document",
                "Calvinist framing vs Arminian framing — no accidental theological landmines",
                "Your church's name, pastor's name, service times — baked into every output",
                "What your congregation actually sounds like — improves every week",
                "Southern Baptist vs Anglican vs Non-denominational tone differences",
                "Sermon series continuity — references previous weeks when relevant",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14"><h2 className="text-3xl font-bold text-gray-900 mb-4">Everything in the content package</h2></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <FileText className="w-6 h-6 text-purple-700" />, title: "Weekly Bulletin Copy", desc: "250-400 words. Denomationally appropriate opening, sermon summary, scripture, closing thought. Your translation throughout." },
              { icon: <MessageSquare className="w-6 h-6 text-purple-700" />, title: "Social Media Posts", desc: "3-5 posts sized for Facebook and Instagram. Weekly scripture graphic text, sermon quote, midweek devotional, Sunday reminder." },
              { icon: <Users className="w-6 h-6 text-purple-700" />, title: "Small Group Questions", desc: "3 discussion questions tied to the week's scripture and sermon theme. Designed for 45-60 minute small group discussion." },
              { icon: <Mic className="w-6 h-6 text-purple-700" />, title: "Ministry Email Template", desc: "Volunteer or ministry-specific email ready to personalize. Welcome back message, service reminder, ministry update." },
              { icon: <BookOpen className="w-6 h-6 text-purple-700" />, title: "Announcement Copy", desc: "2-3 announcement blurbs formatted for bulletin insert, slides, or social caption. Events, volunteer needs, ministry updates." },
              { icon: <Heart className="w-6 h-6 text-purple-700" />, title: "Scripture Graphics", desc: "(Coming Phase 2) Auto-generate scripture card images for Instagram/Facebook. Your translation, your brand colors." },
            ].map((f) => (
              <div key={f.title} className="p-6 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for church budgets</h2>
          <p className="text-gray-600 mb-12">Less than 1 hour of part-time admin labor per month.</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-xl mx-auto">
            {[
              { name: "Solo Pastor", price: "$29", period: "per month", features: ["1 church profile", "Weekly content package", "All 5 content types", "5 social posts/week", "Content library (last 52 weeks)", "Email support"], cta: "Start Free Trial", hi: false },
              { name: "Staff Team", price: "$59", period: "per month", features: ["Up to 3 church profiles", "Team access (up to 5 staff)", "Multiple sermon series", "Custom brand voice training", "Scripture graphic templates", "Priority support"], cta: "Start Free Trial", hi: true },
            ].map((plan) => (
              <div key={plan.name} className={`p-8 rounded-2xl border ${plan.hi ? "border-purple-600 bg-purple-700 shadow-lg" : "border-gray-200 bg-white"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.hi ? "text-purple-300" : "text-gray-500"}`}>{plan.name}</div>
                <div className={`text-4xl font-bold mb-1 ${plan.hi ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.hi ? "text-purple-300" : "text-gray-500"}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.hi ? "text-purple-300" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.hi ? "text-purple-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/sign-up" className={`block text-center py-3 rounded-xl font-semibold ${plan.hi ? "bg-white text-purple-700 hover:bg-purple-50" : "bg-gray-900 text-white hover:bg-gray-800"}`}>{plan.cta}</Link>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6">14-day free trial · No credit card required · Monthly or annual billing</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-purple-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Give those 5-8 hours back to your people</h2>
          <p className="text-purple-300 mb-8">The content still sounds like you. It just takes 10 minutes instead of 8 hours.</p>
          <Link href="/auth/sign-up" className="inline-flex items-center gap-2 bg-white text-purple-800 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-purple-50">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-700 rounded flex items-center justify-center"><BookOpen className="w-3 h-3 text-white" /></div>
            <span className="text-white font-semibold">SermonSuite</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="#how-it-works" className="hover:text-white">How It Works</Link>
            <Link href="#pricing" className="hover:text-white">Pricing</Link>
            <Link href="/auth/sign-up" className="hover:text-white">Start Free</Link>
          </div>
          <div className="text-sm">© 2026 SermonSuite. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
