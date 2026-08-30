import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-black mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Brand */}

          <div className="lg:col-span-2">
            <h2 className="text-5xl font-bold mb-8">
              AIORBIT
            </h2>

            <h3 className="text-2xl font-semibold mb-4">
              The Home of Everything AI.
            </h3>

            <p className="text-zinc-400 leading-8 max-w-md">
              Discover the companies, startups and
              technologies shaping the future of
              artificial intelligence.
            </p>
          </div>

          {/* Explore */}

          <div>
            <h4 className="font-bold tracking-wider mb-6">
              EXPLORE
            </h4>

            <div className="w-16 h-px bg-purple-500 mb-6" />

            <ul className="space-y-4 text-zinc-400">
              <li>
                <Link href="/companies">
                  AI Companies
                </Link>
              </li>

              <li>
                <Link href="/compare">
                  Compare
                </Link>
              </li>

              <li>
                <Link href="/saved">
                  Saved
                </Link>
              </li>
            </ul>
          </div>

          {/* Discover */}

          <div>
            <h4 className="font-bold tracking-wider mb-6">
              DISCOVER
            </h4>

            <div className="w-16 h-px bg-purple-500 mb-6" />

            <ul className="space-y-4 text-zinc-400">
              <li>AI Startups</li>
              <li>Research Labs</li>
              <li>Generative AI</li>
              <li>Open Source</li>
            </ul>
          </div>

          {/* AI Orbit */}

          <div>
            <h4 className="font-bold tracking-wider mb-6">
              AI ORBIT
            </h4>

            <div className="w-16 h-px bg-purple-500 mb-6" />

            <ul className="space-y-4 text-zinc-400">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-zinc-500">
            © 2026 AIORBIT. All rights reserved.
          </p>

          <p className="text-zinc-500">
            Made with{" "}
            <span className="text-red-500">
              ❤️
            </span>{" "}
            by Amandeep
          </p>

        </div>

      </div>
    </footer>
  );
}