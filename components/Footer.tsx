import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-200 mt-12">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500">
        <p>© {year} Juan Carlos Penafiel Suarez — Process Industries News</p>
        <nav className="flex gap-5">
          <Link href="/about" className="hover:text-zinc-800 transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-zinc-800 transition-colors">Privacy Policy</Link>
          <Link href="/legal" className="hover:text-zinc-800 transition-colors">Legal Notice</Link>
        </nav>
      </div>
    </footer>
  );
}
