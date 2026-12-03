const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sultanghc.com' },
    { '@type': 'ListItem', position: 2, name: 'Our Team', item: 'https://www.sultanghc.com/our-team' },
  ],
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.sultanghc.com/#person-nasar-sultan',
  name: 'Dr. Nasar A. Sultan',
  honorificPrefix: 'Dr.',
  honorificSuffix: 'MD',
  jobTitle: 'Founder & Medical Director',
  worksFor: {
    '@type': 'MedicalOrganization',
    name: 'Sultan Global Health Care',
    url: 'https://www.sultanghc.com',
  },
  url: 'https://www.sultanghc.com/our-team',
  image: 'https://www.sultanghc.com/team/Dr Nasar.png',
  description:
    'Dr. Nasar A. Sultan, MD is the Founder and Medical Director of Sultan Global Health Care, a U.S.-based medical tourism concierge connecting American patients with JCI-accredited hospitals in India and Türkiye.',
  knowsAbout: ['Medical tourism', 'Healthcare facilitation', 'International patient care', 'Clinical research'],
  alumniOf: { '@type': 'EducationalOrganization', name: 'U.S. Medical Institution' },
  nationality: 'US',
}

export const metadata = {
  title: 'Our Medical Team | Specialist Doctors, Physiotherapists & Wellness Experts',
  description:
    'Meet the specialist doctors, physiotherapists, nutritionists, and wellness experts within the Sultan GHC clinical network across India and Türkiye. JCI-accredited specialists with decades of international patient experience.',
  keywords: [
    'Sultan GHC doctors',
    'specialist doctors India Türkiye',
    'JCI accredited specialists',
    'cardiologist India',
    'orthopedic surgeon Türkiye',
    'oncologist India',
    'physiotherapist medical tourism',
    'international patient doctors',
    'medical team Sultan GHC',
    'best doctors India for Americans',
  ],
  openGraph: {
    title: 'Our Medical Team | Sultan GHC — Specialist Doctors in India & Türkiye',
    description:
      'Explore our network of specialist doctors, physiotherapists, nutritionists, and wellness experts serving international patients across India and Türkiye.',
    url: 'https://www.sultanghc.com/our-team',
    siteName: 'Sultan Global Health Care',
    type: 'website',
    images: [
      {
        url: '/sghc-new-logo.png',
        width: 1200,
        height: 630,
        alt: 'Sultan GHC Clinical Network — Specialist Doctors in India and Türkiye',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Medical Team | Sultan GHC',
    description:
      'JCI-accredited specialists in Cardiology, Oncology, Orthopedics, and more — serving U.S. patients across India and Türkiye.',
    images: ['/sghc-new-logo.png'],
  },
  alternates: {
    canonical: 'https://www.sultanghc.com/our-team',
  },
}

export default function OurTeamLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      {children}
    </>
  )
}
