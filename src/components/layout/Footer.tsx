import Link from "next/link";

const footerLinks = {
  Tool: [
    { href: "/", label: "Humanizer" },
    { href: "/pricing", label: "Pricing" },
    { href: "/docs", label: "API Docs" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300">
      {/* Footer banner ad */}
      <div className="border-b border-gray-800 py-2 text-center">
        <div className="inline-block px-4 py-1 border border-dashed border-gray-700 rounded text-gray-600 text-xs">
          Advertisement · 728×90
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                H
              </div>
              <span className="font-bold text-white">AI Humanizer</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Transform AI-generated text into natural, human-sounding content.
              Free to use, no signup required.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                className="text-gray-500 hover:text-indigo-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} AI Text Humanizer. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Trusted by{" "}
            <span className="text-indigo-400 font-semibold">50,000+</span>{" "}
            students and creators
          </p>
        </div>
      </div>
    </footer>
  );
}
