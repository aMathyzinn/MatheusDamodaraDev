import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { LeadProvider } from '@/components/site/lead-context'
import { MobileCta } from '@/components/site/mobile-cta'
import { Needs } from '@/components/site/needs'
import { Process } from '@/components/site/process'
import { Projects } from '@/components/site/projects'
import { Technical } from '@/components/site/technical'
import { Testimonials } from '@/components/site/testimonials'

export default function Home() {
  return (
    <LeadProvider>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Needs />
        <Projects />
        <Testimonials />
        <Process />
        <Technical />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </LeadProvider>
  )
}
