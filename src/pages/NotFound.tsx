import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-neutral-200 page-shell page-enter">
      <div className="rounded-3xl border border-black/5 bg-white/50 p-6">
        <div className="text-xl font-semibold">404</div>
        <div className="mt-1 text-sm text-black/50">Page not found</div>
        <Link
          className="mt-4 inline-flex rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white"
          to="/dashboard"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
