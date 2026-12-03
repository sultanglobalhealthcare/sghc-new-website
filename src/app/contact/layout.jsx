const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sultanghc.com' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.sultanghc.com/contact' },
  ],
}

export const metadata = {
  title: 'Contact Sultan GHC | Speak to a Patient Care Coordinator',
  description:
    'Contact Sultan Global Health Care — call, WhatsApp, or email our patient care coordinators. Get a free medical opinion, cost estimate, or book a consultation for treatment in India or Türkiye.',
  alternates: { canonical: 'https://www.sultanghc.com/contact' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Contact Sultan GHC | Speak to a Patient Care Coordinator',
    description:
      'Reach our patient care team by phone, WhatsApp, or email. Get a free medical opinion and cost estimate for treatment in India or Türkiye.',
    url: 'https://www.sultanghc.com/contact',
    siteName: 'Sultan Global Health Care',
    type: 'website',
  },
}

export default function ContactLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  )
}
