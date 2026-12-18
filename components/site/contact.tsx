'use client'

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { track } from '@vercel/analytics'
import { DEFAULT_WHATSAPP_MESSAGE, EMAIL, PROJECT_TYPES, WHATSAPP_DISPLAY } from '@/lib/site'
import { useLead } from './lead-context'
import { WhatsAppLink } from './whatsapp-link'

const EMPTY_FORM = { name: '', email: '', message: '', _honeypot: '' }
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export function Contact() {
  const { type, setType } = useLead()
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [token, setToken] = useState<string | null>(null)
  const turnstileRef = useRef<TurnstileInstance>(null)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!token) {
      setStatus('error')
      setFeedback('A verificação de segurança ainda não terminou. Aguarde um instante e envie de novo, ou me chame no WhatsApp.')
      return
    }
    setStatus('loading')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, projectType: type, turnstileToken: token }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => null)
        setStatus('error')
        setFeedback(data?.error || `Não consegui enviar. Me chame no WhatsApp ou escreva para ${EMAIL}.`)
        return
      }
      setStatus('success')
      setFeedback('Mensagem enviada! Vou responder no seu e-mail.')
      setForm(EMPTY_FORM)
      track('Contact Form Submit')
    } catch {
      setStatus('error')
      setFeedback(`Não consegui enviar. Me chame no WhatsApp ou escreva para ${EMAIL}.`)
    } finally {
      setToken(null)
      turnstileRef.current?.reset()
    }
  }

  const whatsappMessage =
    type && type !== 'Ainda não sei' ? `${DEFAULT_WHATSAPP_MESSAGE} Tenho interesse em: ${type}.` : DEFAULT_WHATSAPP_MESSAGE

  return (
    <section id="contato" className="site-section">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2 className="section-title">Me conta a sua ideia</h2>
          <p className="section-lead">Pode ser só um rascunho. Eu ajudo a transformar em um plano com prazo e valor.</p>
          <WhatsAppLink origin="contato" message={whatsappMessage} className="btn btn-primary mt-8 w-full sm:w-auto">
            Conversar no WhatsApp
          </WhatsAppLink>
          <p className="mt-3 whitespace-nowrap tabular-nums text-muted-foreground">{WHATSAPP_DISPLAY}</p>
          <p className="mt-8 text-muted-foreground">Prefere e-mail?</p>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent('Olá! Vi seu portfólio')}`}
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent"
            onClick={() => track('Email Click')}
          >
            {EMAIL}
          </a>
        </div>

        <form onSubmit={onSubmit} className="space-y-7 rounded-2xl border border-white/10 bg-card p-5 sm:p-8">
          <fieldset>
            <legend className="field-label">O que você quer criar?</legend>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((option) => (
                <label key={option} className="choice">
                  <input
                    type="radio"
                    name="projectType"
                    value={option}
                    checked={type === option}
                    onChange={() => setType(option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">Seu nome</label>
              <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} className="field" />
            </div>
            <div>
              <label htmlFor="email" className="field-label">Seu e-mail</label>
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className="field" />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="field-label">Sua ideia</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={onChange}
              className="field resize-y"
              placeholder="Exemplo: tenho uma loja de roupas e quero vender pela internet."
            />
          </div>

          <div hidden aria-hidden="true">
            <label htmlFor="_honeypot">Deixe em branco</label>
            <input id="_honeypot" name="_honeypot" type="text" tabIndex={-1} autoComplete="off" value={form._honeypot} onChange={onChange} />
          </div>

          {TURNSTILE_SITE_KEY && (
            <Turnstile
              ref={turnstileRef}
              siteKey={TURNSTILE_SITE_KEY}
              onSuccess={setToken}
              onExpire={() => setToken(null)}
              options={{ theme: 'dark', size: 'flexible' }}
            />
          )}

          <div aria-live="polite">
            {(status === 'success' || status === 'error') && (
              <p
                className={`rounded-lg border p-4 ${
                  status === 'success'
                    ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-200'
                    : 'border-red-400/50 bg-red-400/10 text-red-200'
                }`}
              >
                {feedback}
              </p>
            )}
          </div>

          <button type="submit" disabled={status === 'loading'} className="btn btn-light w-full disabled:opacity-60 sm:w-auto">
            {status === 'loading' ? 'Enviando...' : 'Enviar mensagem'}
          </button>
        </form>
      </div>
    </section>
  )
}
