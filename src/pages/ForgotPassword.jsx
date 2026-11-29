import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import AuthLayout from "../components/layouts/AuthLayout";

export default function ForgotPassword() {
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Password recovery will be available once reset support is enabled."
    >
      <div className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-4 text-left">
        <div className="flex gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Password reset is not currently available
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/login"
        className="mt-5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
      >
        Back to login
      </Link>
    </AuthLayout>
  );
}
