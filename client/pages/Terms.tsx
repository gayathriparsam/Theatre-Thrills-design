import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Terms & Conditions - Coming Soon
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          This page is under construction. Please continue working with me to
          fill in the content for this section.
        </p>
        <Link
          to="/"
          className="inline-block bg-theatre-blue text-white px-8 py-3 rounded-md font-semibold hover:bg-theatre-blue/90 transition-all"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
