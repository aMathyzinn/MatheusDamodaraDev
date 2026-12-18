const links = [
  { href: 'https://www.linkedin.com/in/matheus-damodara-a866a9362/', label: 'LinkedIn' },
  { href: 'https://github.com/aMathyzinn', label: 'GitHub' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container flex flex-col justify-between gap-3 py-8 text-small text-muted-foreground sm:flex-row sm:items-center">
        <p>Matheus Damodara, criador do aMathyzin e da VarejoCode.</p>
        <div className="flex gap-8 md:gap-6">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
