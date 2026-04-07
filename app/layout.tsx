import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AeroAI — AI-Powered Business Travel',
  description: 'We help companies manage business travel effortlessly using advanced AI — reducing expenses, eliminating manual work, and keeping everything aligned with your corporate culture.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js" async></script>
      </head>
      <body className="bg-[#FAFAFA] text-gray-900 antialiased selection:bg-gray-200 selection:text-gray-900">
        {children}
      </body>
    </html>
  )
}

