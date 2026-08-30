import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-900 bg-black/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">

        {/* Logo */}

        <Link
          href="/companies"
          className="text-4xl font-bold tracking-tight text-white"
        >
          AIORBIT
        </Link>

        {/* Navigation */}

        <div className="hidden md:flex items-center gap-14 text-base text-zinc-400">

          <Link
            href="/companies"
            className="hover:text-white transition"
          >
            Companies
          </Link>

          <Link
            href="/compare"
            className="hover:text-white transition"
          >
            Compare
          </Link>

          <Link
            href="/saved"
            className="hover:text-white transition"
          >
            Saved
          </Link>

          <Link
            href="#"
            className="hover:text-white transition"
          >
            Resources
          </Link>

        </div>

        {/* Login */}

        <button
          className="
            px-7
            py-3
            rounded-full
            border
            border-zinc-800
            bg-black
            text-white
            hover:border-zinc-600
            transition
          "
        >
          Log In
        </button>

      </div>
    </nav>
  );
}