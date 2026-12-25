import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="p-8 text-center text-[var(--text-main)]">
      <h1 className="mb-2 text-2xl font-semibold">Page not found</h1>
      <p className="mb-4 text-[var(--text-secondary)]">There is nothing at this address.</p>
      <Link to="/" className="underline">
        Back to interview practice
      </Link>
    </div>
  );
}
