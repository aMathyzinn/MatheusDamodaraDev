import type { Metadata, Viewport } from 'next'
import { Archivo, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Uma família só: larga nos títulos, normal nos textos (eixo de largura)
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false, // só aparece nas áreas técnicas, que abrem ao clicar
});

export const viewport: Viewport = {
  viewportFit: 'cover', // libera o uso das bordas seguras do iPhone
  themeColor: '#040509',
}

export const metadata: Metadata = {
  title: 'Matheus Damodara | Criação de sites, sistemas e aplicativos',
  description: 'Crio sites, lojas, painéis de gestão, aplicativos e automações para o seu negócio. Conte sua ideia e peça um orçamento pelo WhatsApp.',
  keywords: ['criação de sites', 'desenvolvimento de sites', 'criar aplicativo', 'painel de gestão', 'dashboard', 'automação', 'desenvolvedor freelancer', 'Full-Stack', 'DevOps'],
  authors: [{ name: 'Matheus Damodara' }],
  creator: 'Matheus Damodara',
  manifest: '/site.webmanifest',
  metadataBase: new URL('https://damodara.xyz'),
  alternates: {
    canonical: 'https://damodara.xyz',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://damodara.xyz',
    title: 'Matheus Damodara | Criação de sites, sistemas e aplicativos',
    description: 'Crio sites, lojas, painéis de gestão, aplicativos e automações para o seu negócio. Conte sua ideia e peça um orçamento pelo WhatsApp.',
    siteName: 'Matheus Damodara',
    images: [
      {
        url: '/og/og.png',
        width: 1200,
        height: 630,
        alt: 'Matheus Damodara: crio sites, sistemas e aplicativos para o seu negócio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matheus Damodara | Criação de sites, sistemas e aplicativos',
    description: 'Crio sites, lojas, painéis de gestão, aplicativos e automações para o seu negócio. Conte sua ideia e peça um orçamento pelo WhatsApp.',
    images: ['/og/og.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Matheus Damodara",
              "url": "https://damodara.xyz",
              "image": "https://damodara.xyz/images/matheusdamodara.webp",
              "jobTitle": "Desenvolvedor de sites, sistemas e aplicativos",
              "sameAs": [
                "https://github.com/aMathyzinn",
                "https://www.linkedin.com/in/matheus-damodara-a866a9362/"
              ]
            })
          }}
        />
      </head>
      <body className={`${archivo.variable} ${geistMono.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
