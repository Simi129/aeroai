import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-600 mb-8 shadow-sm">
            {/* @ts-ignore */}
            <iconify-icon icon="solar:bolt-linear" width="14" style={{ strokeWidth: '1.5' }}></iconify-icon>
            Smarter planning. Lower costs. Zero hassle.
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 mb-6 leading-tight">
            AI-Powered Business Travel<br className="hidden sm:block" /> That Saves Time &amp; Budget
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-500 font-normal mb-10 leading-relaxed">
            We help companies manage business travel effortlessly using advanced AI — reducing expenses, eliminating manual work, and keeping everything aligned with your corporate culture.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 sm:mb-24">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gray-900 px-6 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
            >
              Get Started Now
              {/* @ts-ignore */}
              <iconify-icon icon="solar:arrow-right-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
            </Link>
            <Link
              href="/#how-it-works"
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-medium text-gray-700 shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              See How It Works
            </Link>
          </div>

          {/* Hero Platform Preview Image */}
          <div className="mx-auto max-w-4xl rounded-2xl border border-gray-200/60 bg-white/40 p-2 shadow-2xl shadow-gray-200/50 backdrop-blur-sm">
            <div className="rounded-xl overflow-hidden border border-gray-200/80 bg-gray-50 relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80"
                alt="Platform Interface Preview"
                className="w-full object-cover h-[300px] sm:h-[450px] saturate-[0.85] opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-50/80 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Companies Choose Us */}
      <section id="why-us" className="py-24 bg-white border-y border-gray-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-4">Why Companies Choose Us</h2>
            <p className="text-base text-gray-500 font-normal">Our platform is designed to optimize every aspect of your corporate travel program.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="flex flex-col p-3 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:border-gray-200 transition-colors group">
              <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-5 relative border border-gray-200/50">
                <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80"
                  alt="Financial graphs showing cost savings"
                  className="w-full h-full object-cover transform group-hover:scale-105 saturate-50 group-hover:saturate-100 transition-all duration-700 ease-out"
                />
              </div>
              <div className="px-3 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-sm mb-4 text-gray-700">
                  {/* @ts-ignore */}
                  <iconify-icon icon="solar:wallet-money-linear" width="20" style={{ strokeWidth: '1.5' }}></iconify-icon>
                </div>
                <h3 className="text-base font-medium tracking-tight text-gray-900 mb-2">Cut Travel Costs Instantly</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-normal">Our AI analyzes prices, timing, and policies in real time to find the most cost-efficient options — without compromising comfort or quality.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col p-3 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:border-gray-200 transition-colors group">
              <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-5 relative border border-gray-200/50">
                <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80"
                  alt="Airplane wing saving travel time"
                  className="w-full h-full object-cover transform group-hover:scale-105 saturate-50 group-hover:saturate-100 transition-all duration-700 ease-out"
                />
              </div>
              <div className="px-3 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-sm mb-4 text-gray-700">
                  {/* @ts-ignore */}
                  <iconify-icon icon="solar:clock-circle-linear" width="20" style={{ strokeWidth: '1.5' }}></iconify-icon>
                </div>
                <h3 className="text-base font-medium tracking-tight text-gray-900 mb-2">Book Travel in Minutes</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-normal">No more back-and-forth emails. Our platform streamlines requests, approvals, and bookings into a single, lightning-fast workflow.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col p-3 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:border-gray-200 transition-colors group">
              <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-5 relative border border-gray-200/50">
                <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                  alt="Analytics dashboard for travel management"
                  className="w-full h-full object-cover transform group-hover:scale-105 saturate-50 group-hover:saturate-100 transition-all duration-700 ease-out"
                />
              </div>
              <div className="px-3 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-sm mb-4 text-gray-700">
                  {/* @ts-ignore */}
                  <iconify-icon icon="solar:chart-square-linear" width="20" style={{ strokeWidth: '1.5' }}></iconify-icon>
                </div>
                <h3 className="text-base font-medium tracking-tight text-gray-900 mb-2">Full Visibility & Control</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-normal">Track every trip, expense, and policy deviation from one central dashboard. Make data-driven decisions with ease.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col p-3 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:border-gray-200 transition-colors group">
              <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-5 relative border border-gray-200/50">
                <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transform group-hover:scale-105 saturate-50 group-hover:saturate-100 transition-all duration-700 ease-out"
                />
              </div>
              <div className="px-3 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-sm mb-4 text-gray-700">
                  {/* @ts-ignore */}
                  <iconify-icon icon="solar:buildings-linear" width="20" style={{ strokeWidth: '1.5' }}></iconify-icon>
                </div>
                <h3 className="text-base font-medium tracking-tight text-gray-900 mb-2">Fits Your Corporate Culture</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-normal">We don't replace your processes — we enhance them. Our solution integrates smoothly into your workflow and supports your values.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Results */}
      <section id="how-it-works" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Steps */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-10">How It Works</h2>

              <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-gray-200">
                {/* Step 1 */}
                <div className="relative flex gap-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-sm font-medium text-gray-900 z-10">1</div>
                  <div className="pt-2">
                    <h3 className="text-base font-medium tracking-tight text-gray-900 mb-1">Input Your Travel Needs</h3>
                    <p className="text-sm text-gray-500 font-normal">Tell us your destination, dates, and preferences through our intuitive interface.</p>
                  </div>
                </div>
                {/* Step 2 */}
                <div className="relative flex gap-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900 border border-gray-900 shadow-sm text-sm font-medium text-white z-10">2</div>
                  <div className="pt-2">
                    <h3 className="text-base font-medium tracking-tight text-gray-900 mb-1">AI Does the Heavy Lifting</h3>
                    <p className="text-sm text-gray-500 font-normal">Our system rapidly searches and finds the best routes, prices, and options instantly.</p>
                  </div>
                </div>
                {/* Step 3 */}
                <div className="relative flex gap-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-sm font-medium text-gray-900 z-10">3</div>
                  <div className="pt-2">
                    <h3 className="text-base font-medium tracking-tight text-gray-900 mb-1">Approve &amp; Go</h3>
                    <p className="text-sm text-gray-500 font-normal">Simple approvals, transparent costs, and stress-free travel for your entire team.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Box */}
            <div id="results" className="bg-gray-900 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 -mt-16 -mr-16 text-gray-800 opacity-50">
                {/* @ts-ignore */}
                <iconify-icon icon="solar:chart-square-linear" width="200" style={{ strokeWidth: '1' }}></iconify-icon>
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white mb-6 border border-white/10">
                  {/* @ts-ignore */}
                  <iconify-icon icon="solar:target-linear" width="14" style={{ strokeWidth: '1.5' }}></iconify-icon>
                  The Result
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white mb-8">Transform your travel operations</h3>

                <ul className="space-y-4">
                  {[
                    'Lower travel expenses across the board',
                    'Significantly faster booking process',
                    'Reduced administrative workload for your team',
                    'Consistent, high-quality corporate experience',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      {/* @ts-ignore */}
                      <iconify-icon icon="solar:check-circle-linear" width="20" class="text-gray-400 shrink-0 mt-0.5" style={{ strokeWidth: '1.5' }}></iconify-icon>
                      <span className="text-sm font-normal text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-24 bg-white border-t border-gray-200/50 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-6">Upgrade Your Business Travel Today</h2>
          <p className="text-lg text-gray-500 font-normal mb-10 max-w-xl mx-auto">
            Let AI handle the complexity — so your team can focus on what really matters.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gray-900 px-8 text-sm font-medium text-white shadow-lg shadow-gray-900/10 hover:bg-gray-800 transition-all hover:scale-[1.02]"
          >
            Get Started Now
            {/* @ts-ignore */}
            <iconify-icon icon="solar:arrow-right-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
