import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "../components/home.css";

export default function NotFound() {
  return (
    <main className="cr-home cr-theme cr-tint flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-semibold text-gold">Error 404</p>
      <h1 className="cr-title mt-3">Page not found</h1>
      <p className="mt-4 text-lg">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="cr-nav-btn cr-nav-solid cr-btn-big">Back to Home <ArrowRight aria-hidden="true" /></Link>
        <Link href="/services" className="cr-nav-btn cr-nav-line cr-btn-big">See all services</Link>
      </div>
    </main>
  );
}
