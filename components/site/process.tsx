const steps = [
  { title: 'Conversa', desc: 'Você me conta a ideia pelo WhatsApp ou pelo formulário. Não precisa saber nada de tecnologia.' },
  { title: 'Proposta', desc: 'Você recebe por escrito o que será feito, o prazo e o valor, antes de decidir.' },
  { title: 'Construção', desc: 'Mostro o projeto tomando forma em prévias. Você testa e pede ajustes no caminho.' },
  { title: 'Entrega e suporte', desc: 'Coloco tudo no ar, explico como usar e tiro as suas dúvidas.' },
]

export function Process() {
  return (
    <section id="processo" className="site-section">
      <div className="site-container">
        <h2 className="section-title">Como funciona</h2>
        <p className="section-lead">Da primeira mensagem até o projeto pronto, em quatro passos.</p>
        <ol className="mt-8 grid md:mt-12 md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="timeline-step md:reveal md:border-t-2 md:border-accent md:pt-5">
              <span className="timeline-number wide text-accent md:text-title" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="text-subheading md:mt-2">{step.title}</h3>
              <p className="mt-1 text-muted-foreground md:mt-2">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
