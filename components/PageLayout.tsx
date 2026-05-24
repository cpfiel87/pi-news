import Link from "next/link";

interface Props {
  title: string;
  children: React.ReactNode;
}

export default function PageLayout({ title, children }: Props) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-zinc-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-800 transition-colors"
          >
            ← Back to news
          </Link>
          <span className="text-zinc-300">|</span>
          <span className="text-sm font-medium text-zinc-700">{title}</span>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-10 flex-1 w-full">
        <h1 className="text-2xl font-bold text-zinc-900 mb-8">{title}</h1>
        <div className="prose prose-zinc max-w-none text-sm leading-7 text-zinc-700 space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
