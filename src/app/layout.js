import { Inter } from 'next/font/google'
import Script from 'next/script'
import { CONTACT } from '@/data/constants'
import './globals.css'

const inter = Inter({ subsets: ['latin'], weight: ['400','600','700','800'] })

// Quasor — rastreo de leads de formularios. La clave es pública (viaja en el src
// del script) y solo acepta envíos desde los dominios autorizados en el panel
// de Quasor (giamamg.com), así que los envíos de dev/preview se descartan solos.
const QUASOR_KEY = 'qsr_aiq95yijfaf1gwbv6npepqy2'

// Etiqueta de Google del contenedor que armó Google Ads (2026-12-09). Adentro tiene
// solo el tag de Google Ads AW-18621106456 (sin GA4, que ya carga aparte), así que no
// duplica visitas. Va en el <head> tal cual la da Google y solo en producción.
const GTM_ID = 'GTM-KQPG6XND'
const IS_PROD = process.env.VERCEL_ENV === 'production'

export const viewport = {
  themeColor: '#1B365D',
}

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://giamamg.com'),
  title: 'GIAMA | Concesionario Oficial MG en Mar del Plata',
  description: 'Concesionario oficial MG en Mar del Plata. MG3 y ZS, híbridos y a nafta, y la nueva MG HS. Test drive, cotización y postventa. Grupo GIAMA, más de 40 años en el mercado automotor.',
  keywords: 'MG, GIAMA, concesionario, Mar del Plata, MG3, ZS, MG HS, híbrido, nafta, test drive',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'GIAMA | Concesionario Oficial MG en Mar del Plata',
    description: 'MG3 y ZS, híbridos y a nafta, y la nueva MG HS. Test drive, cotización y postventa en Mar del Plata.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'GIAMA - Concesionario Oficial MG' }],
    type: 'website',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GIAMA | Concesionario Oficial MG en Mar del Plata',
    description: 'MG3 y ZS, híbridos y a nafta, y la nueva MG HS. Test drive, cotización y postventa en Mar del Plata.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'GIAMA - Concesionario Oficial MG' }],
  },
  icons: {
    icon: '/logo-mg.png',
    apple: '/logo-mg.png',
  },
  manifest: '/manifest.json',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: 'GIAMA - Concesionario Oficial MG',
  description: 'Concesionario oficial MG en Mar del Plata. Venta de MG3 y ZS, híbridos y a nafta, y la nueva MG HS.',
  url: 'https://giamamg.com',
  logo: 'https://giamamg.com/logo-mg.png',
  image: 'https://giamamg.com/og-image.jpg',
  telephone: CONTACT.phone,
  email: CONTACT.email,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    name: 'Postventa',
    telephone: '+54 223 438-7654',
    availableLanguage: 'es',
  },
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Gascón 3265',
      addressLocality: 'Mar del Plata',
      addressRegion: 'Buenos Aires',
      postalCode: '7600',
      addressCountry: 'AR',
    },
    {
      '@type': 'PostalAddress',
      name: 'Senderos',
      streetAddress: 'Av. Jorge Newbery 4650',
      addressLocality: 'Mar del Plata',
      addressRegion: 'Buenos Aires',
      postalCode: '7600',
      addressCountry: 'AR',
    },
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -38.0055,
    longitude: -57.5426,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '17:00',
    },
  ],
  brand: {
    '@type': 'Brand',
    name: 'MG Motor',
  },
  areaServed: {
    '@type': 'City',
    name: 'Mar del Plata',
  },
  priceRange: 'USD 25,900 - USD 29,900',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué garantía tienen los vehículos MG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Todos los vehículos MG cuentan con 6 años o 120.000 km de garantía en el vehículo y hasta 7 años o 150.000 km en la batería híbrida de las versiones Hybrid+.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Los MG Hybrid+ necesitan enchufe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Tanto el MG3 Hybrid+ como el MG ZS Hybrid+ son Full Hybrid. La batería se recarga sola con el motor de combustión y la frenada regenerativa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Dónde se encuentra el concesionario GIAMA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'GIAMA tiene dos locales en Mar del Plata: Gascón 3265 y Av. Jorge Newbery 4650 (Senderos). Horario: lunes a viernes de 9 a 18 hs, sábados de 9 a 17 hs.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo puedo agendar un test drive?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Podés agendar tu test drive completando el formulario en la web, llamando al ${CONTACT.phone}, contactando por WhatsApp al ${CONTACT.whatsappDisplay} o acercándote al concesionario.`,
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué formas de pago aceptan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Aceptamos pago de contado y ofrecemos opciones de financiación. Contactanos para conocer las condiciones vigentes.',
      },
    },
    {
      '@type': 'Question',
      name: '¿MG tiene servicio de postventa en Argentina?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Sí. GIAMA cuenta con servicio técnico oficial MG con técnicos certificados, repuestos originales y mantenimiento según estándares de fábrica. Teléfono de postventa: ${CONTACT.posventa}.`,
      },
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {IS_PROD && (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
            <script
              dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());` }}
            />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        {/* reCAPTCHA v3 — se carga on-demand desde LeadForm (primer foco del formulario)
            para no competir por ancho de banda en la carga inicial. */}
        {/* Quasor — captura los leads de los formularios (nombre, email, teléfono)
            y los atribuye a la campaña/anuncio vía los parámetros UTM de la URL. */}
        <Script
          id="quasor-tracking"
          src={`https://api.quasor.app/api/t/q.js?k=${QUASOR_KEY}`}
          strategy="afterInteractive"
        />
        {/* Google Analytics 4 — only in production */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="lazyOnload" />
            <Script id="ga4-init" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');` }} />
          </>
        )}
        {/* Meta Pixel — only in production */}
        {process.env.NEXT_PUBLIC_FB_PIXEL_ID && (
          <>
            <Script id="fb-pixel" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');fbq('track','PageView');` }} />
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FB_PIXEL_ID}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}
      </body>
    </html>
  )
}
