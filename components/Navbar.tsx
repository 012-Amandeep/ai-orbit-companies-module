import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-900 bg-black">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link
          href="/companies"
          className="text-3xl font-bold tracking-tight"
        >
          AIORBIT
        </Link>

        <div className="hidden md:flex items-center gap-10 text-zinc-400">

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

        <button className="px-5 py-2 rounded-full border border-zinc-800 hover:border-purple-500 transition">
          Log In
        </button>

      </div>
    </nav>
  );
}