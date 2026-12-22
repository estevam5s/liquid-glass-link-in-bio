import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Estevam Souza | Engenheiro de Dados",
  description: "Engenheiro de Dados | Data Engineer | Desenvolvedor Full Stack. Encontre todos os meus links, projetos e redes sociais em um só lugar.",
  generator: "v0.app",
  applicationName: "Estevam Souza - Link Bio",
  authors: [{ name: "Estevam Souza", url: "https://estevamsouza.com.br" }],
  creator: "Estevam Souza",
  publisher: "Estevam Souza",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.jpg",
    apple: "/favicon.jpg",
    other: [
      {
        rel: "apple-touch-icon",
        url: "/favicon.jpg",
      },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://estevamsouza.com.br",
    title: "Estevam Souza | Engenheiro de Dados",
    description: "Engenheiro de Dados | Data Engineer | Desenvolvedor Full Stack. Encontre todos os meus links, projetos e redes sociais em um só lugar.",
    siteName: "Estevam Souza",
    locale: "pt_BR",
    alternateLocale: "en_US",
    images: [
      {
        url: "https://media.licdn.com/dms/image/v2/D4D03AQEs6ZV-bZPnsw/profile-displayphoto-crop_800_800/B4DZxX5QgPIwAQ-/0/1771001154474?e=1775088000&v=beta&t=NDXzIWyyH1Tp3xaXi5O0MVh2wDW40a7OBIY7k32TGfE",
        width: 800,
        height: 800,
        alt: "Estevam Souza - Engenheiro de Dados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estevam Souza | Engenheiro de Dados",
    description: "Engenheiro de Dados | Data Engineer | Desenvolvedor Full Stack. Encontre todos os meus links em um só lugar.",
    creator: "@estevamsouza",
    images: [
      "https://media.licdn.com/dms/image/v2/D4D03AQEs6ZV-bZPnsw/profile-displayphoto-crop_800_800/B4DZxX5QgPIwAQ-/0/1771001154474?e=1775088000&v=beta&t=NDXzIWyyH1Tp3xaXi5O0MVh2wDW40a7OBIY7k32TGfE",
    ],
  },
  verification: {
    google: "google-site-verification-code",
  },
  category: "personal",
  classification: "Personal Link Bio",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a2e" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/favicon.jpg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Estevam Souza" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="theme-color" content="#fafaf8" />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').then(
                    (registration) => {
                      console.log('Service Worker registered with scope:', registration.scope);
                    },
                    (error) => {
                      console.log('Service Worker registration failed:', error);
                    }
                  );
                });
              }

              let deferredPrompt;
              window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                deferredPrompt = e;
              });

              window.addEventListener('appinstalled', () => {
                deferredPrompt = null;
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
