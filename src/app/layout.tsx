import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "MovieZap - Download Movies",
  description: "Download latest movies in Telugu, Tamil, and more",
};

const categories = [
  { name: "Telugu Movies", slug: "telugu-2026-movies" },
  { name: "Tamil Movies", slug: "tamil-new-movies" },
  { name: "Hollywood Dubbed", slug: "hollywood-telugu-dubbed" },
  { name: "Web Series", slug: "telugu-web-series" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-black text-white">
          <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
              <Link href="/" className="text-lg font-semibold text-white underline">
                MovieZap
              </Link>
              <Link 
                href="https://t.me/telugudbmovies1" 
                className="text-sm text-gray-400 hover:text-blue-400 underline"
              >
                Telegram
              </Link>
            </div>
          </header>

          <nav className="bg-gray-900 border-b border-gray-800">
            <div className="max-w-4xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="text-sm text-gray-300 hover:text-blue-400 underline whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </nav>

          <main className="max-w-4xl mx-auto px-4 py-6">
            {children}
          </main>

          <footer className="border-t border-gray-800 py-4">
            <div className="max-w-4xl mx-auto px-4 text-center text-xs text-gray-500">
              © 2026 MovieZap
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
