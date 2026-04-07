export default function Footer() {
  return (
    <footer className="border-t border-gray-200/50 bg-[#FAFAFA] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-normal text-gray-400">
        <div className="flex items-center gap-2">
          {/* @ts-ignore */}
          <iconify-icon icon="solar:routing-2-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
          <span className="font-medium tracking-tight uppercase text-gray-500">AeroAI</span>
        </div>
        <p>© 2024 AeroAI Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}