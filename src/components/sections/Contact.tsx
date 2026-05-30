'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import MagneticButton from '@/components/ui/MagneticButton'

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/alok-bbab30400/', handle: 'in/alok-bbab30400' },
  { name: 'WhatsApp', href: 'https://wa.me/918269343300', handle: '+91 8269343300' },
  { name: 'Email', href: 'mailto:alokpanchal9696@gmail.com', handle: 'alokpanchal9696@gmail.com' },
]

const RECEIVER_EMAIL = 'alokpanchal9696@gmail.com'

// EmailJS credentials — env vars first, hardcoded fallback so the form works on
// fresh Vercel deploys before env vars are configured.
const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_mdl08bw'
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_t608svz'
const EMAILJS_PUBLIC_KEY = (
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'WkQg0LsXzmS0iio4G'
).trim()

// Initialize EmailJS once at module load (v4 SDK)
if (typeof window !== 'undefined') {
  try {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
  } catch {
    /* init also happens via send() options as a fallback */
  }
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const [status, setStatus] = useState<Status>('idle')

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 4000)
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      showToast('Please fix the errors above', 'error')
      return
    }

    setStatus('loading')

    const payload = {
      to_email: RECEIVER_EMAIL,
      from_name: form.name,
      from_email: form.email,
      phone: form.phone || 'Not provided',
      project_type: form.projectType || 'Not specified',
      budget: form.budget || 'Not specified',
      message: form.message,
      reply_to: form.email,
    }

    // Always log so delivery can be verified in any environment
    // eslint-disable-next-line no-console
    console.log('[EmailJS] Sending', {
      serviceId: EMAILJS_SERVICE_ID,
      templateId: EMAILJS_TEMPLATE_ID,
      publicKey: EMAILJS_PUBLIC_KEY ? `${EMAILJS_PUBLIC_KEY.slice(0, 4)}...` : 'MISSING',
      payload,
    })

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        payload,
        EMAILJS_PUBLIC_KEY
      )

      // eslint-disable-next-line no-console
      console.log('[EmailJS] ✅ Success', response)

      setStatus('success')
      showToast('Message sent successfully', 'success')
      setForm({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' })
      setErrors({})

      setTimeout(() => setStatus('idle'), 2200)
    } catch (err: any) {
      const text =
        err?.text ||
        err?.message ||
        (typeof err === 'string' ? err : 'Unknown error')
      const statusCode = err?.status

      // eslint-disable-next-line no-console
      console.error('[EmailJS] ❌ Failed', { statusCode, text, raw: err })

      setStatus('error')
      showToast(
        statusCode ? `Failed (${statusCode}): ${text}` : `Failed: ${text}`,
        'error'
      )
      setTimeout(() => setStatus('idle'), 3500)
    }
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-accent-cyan font-medium"
          >
            Contact
          </motion.span>
          <AnimatedHeading
            text="Let's Build Something Exceptional"
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 max-w-3xl mx-auto leading-[1.1] tracking-tight"
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-2xl p-6 sm:p-8 space-y-5"
            noValidate
          >
            <div className="grid md:grid-cols-2 gap-5">
              <Field
                label="Name"
                type="text"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                error={errors.name}
                required
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={errors.email}
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <Field
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
              />
              <Field
                label="Project Type"
                type="text"
                value={form.projectType}
                onChange={(v) => setForm({ ...form, projectType: v })}
                placeholder="Shopify build, Reels, Meta ads..."
              />
            </div>
            <Field
              label="Budget"
              type="text"
              value={form.budget}
              onChange={(v) => setForm({ ...form, budget: v })}
              placeholder="e.g. $2,000 — $5,000"
            />
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
                Message <span className="text-accent-purple">*</span>
              </label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 focus:outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] text-white text-sm placeholder:text-white/25 transition-all resize-none"
              />
              {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
            </div>

            <SubmitButton status={status} />
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass rounded-2xl p-6 sm:p-8 flex flex-col"
          >
            <h3 className="text-xl font-display font-bold mb-6">Connect</h3>
            <div className="space-y-1 flex-1">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between py-3 border-b border-white/[0.05] group"
                >
                  <div>
                    <p className="text-sm text-white/75 group-hover:text-white transition-colors">{s.name}</p>
                    <p className="text-[11px] text-white/30 mt-0.5">{s.handle}</p>
                  </div>
                  <span className="text-white/30 group-hover:text-accent-cyan transition-colors">→</span>
                </motion.a>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/[0.05] space-y-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1">Email</p>
                <a href={`mailto:${RECEIVER_EMAIL}`} className="text-sm gradient-text font-medium break-all">
                  {RECEIVER_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1">WhatsApp</p>
                <a
                  href="https://wa.me/918269343300"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-white/75 hover:text-accent-cyan transition-colors"
                >
                  +91 8269343300
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}
            className={`fixed bottom-8 left-1/2 z-[200] glass-strong px-6 py-3 rounded-full text-sm border flex items-center gap-2 ${
              toast.type === 'success'
                ? 'border-green-400/30 text-green-400'
                : 'border-red-400/30 text-red-400'
            }`}
          >
            {toast.type === 'success' ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 8v4M12 16h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function SubmitButton({ status }: { status: Status }) {
  const isLoading = status === 'loading'
  const isSuccess = status === 'success'
  const isError = status === 'error'

  return (
    <MagneticButton>
      <button
        type="submit"
        disabled={isLoading || isSuccess}
        className="relative inline-flex items-center justify-center gap-2 min-w-[180px] px-8 py-3.5 rounded-full text-white font-medium text-sm overflow-hidden transition-all hover:opacity-95 disabled:cursor-not-allowed"
        style={{
          background: isSuccess
            ? 'linear-gradient(135deg, #10b981, #00F5FF)'
            : isError
              ? 'linear-gradient(135deg, #ef4444, #f97316)'
              : 'linear-gradient(135deg, #9D4EDD, #3A86FF)',
          boxShadow: isSuccess
            ? '0 10px 30px rgba(16,185,129,0.35)'
            : isError
              ? '0 10px 30px rgba(239,68,68,0.35)'
              : '0 10px 30px rgba(157,78,221,0.3)',
        }}
      >
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.span
              key="loading"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              <Spinner />
              Sending...
            </motion.span>
          )}
          {isSuccess && (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <motion.path
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </svg>
              Sent
            </motion.span>
          )}
          {isError && (
            <motion.span
              key="error"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              className="flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 8v4M12 16h.01" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              Try again
            </motion.span>
          )}
          {status === 'idle' && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              Send Message
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </MagneticButton>
  )
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path
        d="M12 2a10 10 0 0110 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Field({
  label,
  type,
  value,
  onChange,
  error,
  required,
  placeholder,
}: {
  label: string
  type: string
  value: string
  onChange: (v: string) => void
  error?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
        {label}
        {required && <span className="text-accent-purple ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 focus:outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] text-white text-sm placeholder:text-white/25 transition-all"
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  )
}
