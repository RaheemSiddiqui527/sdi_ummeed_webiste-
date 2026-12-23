import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-brand">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-bold text-navy sm:text-5xl">Page Not Found</h1>
      <p className="mt-3 max-w-md text-base text-ink-muted">
        The page you are looking for may have moved or is no longer available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Return Home</Button>
        <Button href="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </div>
  );
}
