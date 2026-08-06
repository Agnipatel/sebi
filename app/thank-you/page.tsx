import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6 shadow-2xl">
        <div className="flex justify-center">
          <CheckCircle className="h-20 w-20 text-teal-400" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white tracking-tight">Thank You!</h1>
          <p className="text-slate-400">
            We have received your details. Our expert team will get in touch with you shortly to help you start your journey.
          </p>
        </div>
        <div className="pt-4">
          <Link href="/">
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-6 rounded-xl">
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
