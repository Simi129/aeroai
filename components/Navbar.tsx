'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/50 bg-[#FAFAFA]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            {/* @ts-ignore */}
            <iconify-icon icon="solar:routing-2-linear" width="24" style={{ strokeWidth: '1.5' }}></iconify-icon>
            <span className="text-sm font-semibold tracking-tight uppercase">AeroAI</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <Link href="/#why-us" className="hover:text-gray-900 transition-colors">Why Us</Link>
            <Link href="/#how-it-works" className="hover:text-gray-900 transition-colors">How It Works</Link>
            <Link href="/#results" className="hover:text-gray-900 transition-colors">Results</Link>
          </div>

          {/* CTA — Login removed */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex h-9 items-center justify-center rounded-md bg-gray-900 px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}