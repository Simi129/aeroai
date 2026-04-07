'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

type ContactMethod = 'email' | 'phone' | 'whatsapp' | 'telegram'

const contactOptions: { value: ContactMethod; label: string }[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telegram', label: 'Telegram' },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    preferredContact: '' as ContactMethod | '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      } else {
        setStatus('success')
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  const isValid = form.firstName && form.company && form.email && form.preferredContact

  return (
    <>
      <Navbar />

      <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-32 overflow-hidden min-h-[calc(100vh-64px)]">
        {/* Grid background same as hero */}
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>

        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">

          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-10"
          >
            {/* @ts-ignore */}
            <iconify-icon icon="solar:arrow-left-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
            Back to home
          </Link>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-600 mb-8 shadow-sm">
            {/* @ts-ignore */}
            <iconify-icon icon="solar:letter-linear" width="14" style={{ strokeWidth: '1.5' }}></iconify-icon>
            Get in touch — we respond within 24 hours
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-4 leading-tight">
            Let's Get Your Team<br className="hidden sm:block" /> Flying Smarter
          </h1>
          <p className="text-base text-gray-500 font-normal mb-10 leading-relaxed">
            Fill in your details and we'll reach out via your preferred channel to discuss how AeroAI can transform your corporate travel.
          </p>

          {status === 'success' ? (
            /* Success state */
            <div className="rounded-2xl bg-white border border-gray-200 p-10 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-900 mx-auto mb-5">
                {/* @ts-ignore */}
                <iconify-icon icon="solar:check-circle-linear" width="28" style={{ color: 'white', strokeWidth: '1.5' }}></iconify-icon>
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-gray-900 mb-2">Request received!</h2>
              <p className="text-sm text-gray-500 mb-8">
                We'll get back to you via <span className="font-medium text-gray-700">{contactOptions.find(o => o.value === form.preferredContact)?.label}</span> as soon as possible.
              </p>
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-gray-900 px-5 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
              >
                Back to home
              </Link>
            </div>
          ) : (
            /* Form */
            <div className="rounded-2xl bg-white border border-gray-200 p-6 sm:p-8 shadow-sm">
              <div className="space-y-5">

                {/* First name + Last name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      First name <span className="text-gray-900">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Last name <span className="text-gray-400 text-xs font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Smith"
                      className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Company <span className="text-gray-900">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Email <span className="text-gray-900">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@acme.com"
                    className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Phone <span className="text-gray-400 text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 555 000 0000"
                    className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                  />
                </div>

                {/* Preferred contact */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Preferred contact method <span className="text-gray-900">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="preferredContact"
                      value={form.preferredContact}
                      onChange={handleChange}
                      className="w-full h-10 rounded-md border border-gray-200 bg-[#FAFAFA] px-3 pr-8 text-sm text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                      required
                    >
                      <option value="" disabled>Select a method…</option>
                      {contactOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {/* chevron */}
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {/* @ts-ignore */}
                      <iconify-icon icon="solar:alt-arrow-down-linear" width="14" style={{ strokeWidth: '1.5' }}></iconify-icon>
                    </div>
                  </div>
                </div>

                {/* Error message */}
                {status === 'error' && (
                  <p className="text-sm text-red-500 flex items-center gap-1.5">
                    {/* @ts-ignore */}
                    <iconify-icon icon="solar:close-circle-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
                    {errorMsg}
                  </p>
                )}

                {/* Divider */}
                <div className="border-t border-gray-100 pt-2"></div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  disabled={!isValid || status === 'loading'}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-md bg-gray-900 px-6 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      {/* @ts-ignore */}
                      <iconify-icon icon="solar:refresh-linear" width="16" style={{ strokeWidth: '1.5', animation: 'spin 1s linear infinite' }}></iconify-icon>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Request
                      {/* @ts-ignore */}
                      <iconify-icon icon="solar:arrow-right-linear" width="16" style={{ strokeWidth: '1.5' }}></iconify-icon>
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  By submitting, you agree to our{' '}
                  <span className="underline underline-offset-2 cursor-pointer hover:text-gray-600">Privacy Policy</span>.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
