import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, Sparkles, Library, Settings, FileText, ArrowRight } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/auth/sign-in");
  const user = await currentUser();
  const firstName = user?.firstName || "Pastor";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2"><div className="w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center"><BookOpen className="w-4 h-4 text-white" /></div><span className="font-bold text-gray-900">SermonSuite</span></div>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/generate" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><Sparkles className="w-4 h-4" />Generate</Link>
            <Link href="/library" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><Library className="w-4 h-4" />Library</Link>
            <Link href="/profile" className="text-gray-600 hover:text-gray-900"><Settings className="w-4 h-4" /></Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8"><h1 className="text-2xl font-bold text-gray-900">Good morning, {firstName} 👋</h1><p className="text-gray-600 mt-1">Ready to create this week&apos;s content?</p></div>

        {/* Quick stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Content Packages", value: "0", sub: "Generated", icon: <FileText className="w-5 h-5 text-purple-600" /> },
            { label: "Social Posts", value: "0", sub: "Created", icon: <Sparkles className="w-5 h-5 text-blue-600" /> },
            { label: "Saved to Library", value: "0", sub: "This year", icon: <Library className="w-5 h-5 text-green-600" /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3"><span className="text-sm text-gray-500">{s.label}</span>{s.icon}</div>
              <div className="text-3xl font-bold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-purple-700 rounded-2xl p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-2">Generate this week&apos;s content package</h2>
              <p className="text-purple-200 text-sm">Input your sermon text and key points. Get your bulletin, social posts, discussion questions, and more in under 60 seconds.</p>
            </div>
            <Link href="/generate" className="shrink-0 inline-flex items-center gap-2 bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50">
              Generate Content <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Church profile prompt */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
          <Settings className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-purple-800 font-medium">Set up your church profile first</p>
            <p className="text-sm text-purple-600 mt-1">SermonSuite needs your denomination, preferred Bible translation, and church voice to generate accurate content. <Link href="/profile" className="underline">Set up now →</Link></p>
          </div>
        </div>
      </main>
    </div>
  );
}
