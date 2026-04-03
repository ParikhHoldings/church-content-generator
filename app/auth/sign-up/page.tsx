import { SignUp } from "@clerk/nextjs";
import { BookOpen } from "lucide-react";
export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4"><div className="w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center"><BookOpen className="w-4 h-4 text-white" /></div><span className="font-bold text-gray-900 text-lg">SermonSuite</span></div>
          <h1 className="text-2xl font-bold text-gray-900">Start your free 14-day trial</h1>
          <p className="text-gray-600 mt-2 text-sm">No credit card. Cancel anytime.</p>
        </div>
        <SignUp />
      </div>
    </div>
  );
}
