const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sultanghc.com' },
    { '@type': 'ListItem', position: 2, name: 'Enquiry', item: 'https://www.sultanghc.com/enquiry' },
  ],
}

export const metadata = {
  title: 'Request Your Free First Medical Opinion | Contact Sultan GHC',
  description:
    'Submit your medical enquiry to Sultan GHC and receive a free expert opinion, specialist recommendations, and a transparent treatment cost estimate within 24–48 hours. No obligation. Call +1-610-787-0713 or enquire online.',
  keywords: [
    'free first medical opinion USA',
    'medical tourism enquiry',
    'contact Sultan GHC',
    'submit medical records',
    'get treatment cost estimate India Türkiye',
    'book medical consultation abroad',
    'free first consultation medical tourism',
    'medical tourism patient form',
    'Sultan GHC enquiry',
    'international patient inquiry',
  ],
  openGraph: {
    title: 'Request Your Free First Medical Opinion | Sultan GHC',
    description:
      'Get a free medical case review, specialist match, and cost estimate from Sultan GHC within 24–48 hours. No commitment required.',
    url: 'https://www.sultanghc.com/enquiry',
    siteName: 'Sultan Global Health Care',
    type: 'website',
    images: [
      {
        url: '/sghc-new-logo.png',
        width: 1200,
        height: 630,
        alt: 'Sultan GHC — Request a Free Medical Opinion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request Your Free First Medical Opinion | Sultan GHC',
    description:
      'Submit your case and receive specialist recommendations, hospital options, and a cost estimate within 24–48 hours. Free. No obligation.',
    images: ['/sghc-new-logo.png'],
  },
  alternates: {
    canonical: 'https://www.sultanghc.com/enquiry',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function EnquiryLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  )
}
