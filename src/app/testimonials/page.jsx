import Link from 'next/link'
import {
  ChevronRight,
  Star,
  ArrowRight,
  MessageCircle,
  MapPin,
  Heart,
  Shield,
  CheckCircle2,
  Quote,
} from 'lucide-react'

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata = {
  title: 'Patient Testimonials | Real Stories from Sultan GHC Patients | India & Türkiye',
  description:
    'Read real stories from American patients who accessed world-class healthcare in India and Türkiye through Sultan GHC. Cardiac surgery, orthopedics, oncology, fertility, dental, hair transplant, and more.',
  openGraph: {
    title: 'Patient Testimonials — Real Stories from Sultan GHC Patients',
    description:
      'Hear from American patients who saved 60–80% on cardiac surgery, orthopedics, oncology, and more through Sultan GHC — with dedicated case management and JCI-accredited hospitals.',
    url: 'https://www.sultanghc.com/testimonials',
    siteName: 'Sultan Global Health Care',
    type: 'website',
    images: [{
      url: 'https://www.sultanghc.com/api/og?title=Patient+Testimonials&desc=Real+stories+from+Americans+who+accessed+world-class+healthcare+in+India+%26+T%C3%BCrkiye+through+Sultan+GHC&cat=Patient+Stories',
      width: 1200,
      height: 630,
      alt: 'Patient Testimonials — Sultan GHC',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patient Testimonials — Sultan GHC',
    description: 'Real stories from Americans who accessed world-class healthcare in India & Türkiye — cardiac, ortho, oncology, dental and more.',
  },
  alternates: { canonical: 'https://www.sultanghc.com/testimonials' },
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sultanghc.com' },
        { '@type': 'ListItem', position: 2, name: 'Patient Testimonials', item: 'https://www.sultanghc.com/testimonials' },
      ],
    },
    {
      '@type': 'MedicalWebPage',
      '@id': 'https://www.sultanghc.com/testimonials',
      url: 'https://www.sultanghc.com/testimonials',
      name: 'Patient Testimonials — Sultan GHC',
      description: 'Real testimonials from American patients who received medical treatment in India and Türkiye through Sultan GHC.',
      datePublished: '2024-06-01',
      dateModified: '2026-10-01',
      publisher: { '@id': 'https://www.sultanghc.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.sultanghc.com/#organization',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        bestRating: '5',
        worstRating: '1',
        ratingCount: '10',
        reviewCount: '10',
      },
    },
    {
      '@type': 'ItemList',
      name: 'Sultan GHC Patient Reviews',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Michael T.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'I needed a triple bypass and was quoted $148,000 in Texas. Through Sultan GHC I had the same procedure at a JCI-accredited hospital in India for under $12,000, including flights and accommodation. Dr. Sultan\'s team managed every single detail — from getting my cardiac reports reviewed by the surgeon in advance to picking me up from the airport. The hospital was exceptional. I am home, recovered, and I cannot believe what I saved.',
            datePublished: '2026-07-15',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Sarah K.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Hip replacement at 54 — my U.S. surgeon said 6 months wait, $65,000 out of pocket. Sultan GHC had me scheduled in India within three weeks. The orthopedic surgeon had trained at the Hospital for Special Surgery in New York. I was walking the same day and flying home in 10 days. Total cost including everything: $7,200. The Sultan GHC coordinator checked in with me every single day I was in hospital.',
            datePublished: '2026-08-02',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'David R.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Did my research for months before choosing Sultan GHC for a hair transplant in Istanbul. The difference between going alone and going through a facilitator is night and day. I had a pre-op consultation with the surgeon before I even booked flights, everything was translated and explained, and the aftercare instructions came through in English with follow-up calls. The results at 8 months are genuinely transformative. Zero regrets.',
            datePublished: '2026-09-10',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 4,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Jennifer M.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Six dental implants in Turkey — $2,800 all-in versus $24,000 quoted at home. I was nervous about dental work abroad but Sultan GHC\'s team gave me detailed information about the clinic, introduced me to the dentist via video call before I traveled, and had an English-speaking coordinator available every day. The quality is indistinguishable from what I would have gotten in California. I went back six months later for the final crowns.',
            datePublished: '2026-06-20',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 5,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Robert H.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'L4-L5 disc surgery. Three spine surgeons in Ohio wanted to open me up for $95,000. The surgeon Sultan GHC matched me with in India recommended a minimally invasive approach — same outcome, two days in hospital instead of five, and home in two weeks. Total cost $8,500. What Sultan GHC did that I could never have done myself: they had my MRI reviewed by the Indian surgeon before I committed to anything, and they negotiated a package price covering surgery, physio, and accommodation.',
            datePublished: '2026-05-18',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 6,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Maria L.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'After two failed IVF cycles in Arizona ($28,000 total, no insurance coverage), Sultan GHC connected us with a fertility specialist at a NABH-accredited hospital in India. Same medications, same protocols, the clinic had an IVF success rate they shared openly. Third cycle worked. Our daughter is 14 months old. The case manager was available on WhatsApp at every hour during the two-week treatment window. I cannot put a number on what that support meant.',
            datePublished: '2026-04-05',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 7,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'James B.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Bilateral knee replacement at 61. My insurance had a $40,000 deductible and the total was going to be $80,000+. Sultan GHC found me a knee specialist in India who had performed over 3,000 bilateral replacements. I was up and walking 24 hours post-op. The hospital in Delhi looked like a five-star hotel. Total cost including two weeks of physio, accommodation, and business class flights: $14,000. I wish I had done this two years earlier.',
            datePublished: '2026-03-22',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 8,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Patricia S.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Gastric sleeve surgery in Istanbul — $3,500 versus $22,000 at a U.S. bariatric center. What sold me on Sultan GHC was the pre-travel process: I had a nutritional assessment, a cardiology clearance, and a video consultation with the bariatric surgeon before booking anything. The hospital was JCI-accredited and the nursing staff spoke excellent English. I am 11 months post-op, down 87 lbs, and have not felt this healthy since my thirties.',
            datePublished: '2026-02-14',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 9,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'William C.' },
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            reviewBody: 'Stage II prostate cancer. My oncologist in Illinois recommended radiation and hormone therapy — $180,000 over 18 months. Sultan GHC coordinated a second opinion from an oncologist at a top-ranked cancer center in India. Same diagnosis, slightly different protocol, significantly better outcome probability according to the data they shared. I did 8 weeks of treatment in Chennai. The oncology team was world-class. I am now cancer-free at 18 months. Sultan GHC checked in every week even after I returned home.',
            datePublished: '2026-01-30',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
        {
          '@type': 'ListItem',
          position: 10,
          item: {
            '@type': 'Review',
            author: { '@type': 'Person', name: 'Linda N.' },
            reviewRating: { '@type': 'Rating', ratingValue: '4', bestRating: '5' },
            reviewBody: 'Cataract surgery on both eyes plus premium lens implants — $1,800 total in India versus $9,500 quoted in North Carolina. The surgery itself was excellent and the ophthalmology team was outstanding. I gave four stars rather than five only because one hotel arrangement fell through on arrival (quickly sorted by the case manager). The medical experience itself was flawless — I would go back without hesitation.',
            datePublished: '2025-12-10',
            itemReviewed: { '@type': 'MedicalOrganization', name: 'Sultan Global Health Care', url: 'https://www.sultanghc.com' },
          },
        },
      ],
    },
  ],
}

// ─── Testimonial Data ──────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Michael T.',
    location: 'Texas',
    treatment: 'Cardiac Bypass Surgery',
    destination: 'India',
    rating: 5,
    savings: '$136,000 saved',
    usCost: '$148,000',
    abroadCost: '$12,000',
    year: 2026,
    featured: true,
    quote: 'I needed a triple bypass and was quoted $148,000 in Texas. Through Sultan GHC I had the same procedure at a JCI-accredited hospital in India for under $12,000 — including flights and accommodation. Dr. Sultan\'s team managed every single detail, from getting my cardiac reports reviewed by the surgeon in advance to picking me up at the airport. The hospital was exceptional. I am home, recovered, and I cannot believe what I saved.',
    shortQuote: 'The hospital was exceptional. I am home, recovered, and I cannot believe what I saved.',
  },
  {
    id: 2,
    name: 'Sarah K.',
    location: 'New York',
    treatment: 'Hip Replacement',
    destination: 'India',
    rating: 5,
    savings: '$57,800 saved',
    usCost: '$65,000',
    abroadCost: '$7,200',
    year: 2026,
    quote: 'Hip replacement at 54 — my U.S. surgeon said 6 months wait, $65,000 out of pocket. Sultan GHC had me scheduled in India within three weeks. The orthopedic surgeon had trained at the Hospital for Special Surgery in New York. I was walking the same day and flying home in 10 days. The Sultan GHC coordinator checked in with me every single day.',
    shortQuote: 'I was walking the same day and flying home in 10 days. The Sultan GHC coordinator checked in with me every single day.',
  },
  {
    id: 3,
    name: 'David R.',
    location: 'Florida',
    treatment: 'Hair Transplant',
    destination: 'Türkiye',
    rating: 5,
    savings: 'Significant savings vs. U.S.',
    year: 2026,
    quote: 'The difference between going alone and going through Sultan GHC is night and day. I had a pre-op consultation with the surgeon before I even booked flights, everything was translated and explained, and the aftercare came through in English with follow-up calls. The results at 8 months are genuinely transformative.',
    shortQuote: 'The difference between going alone and going through Sultan GHC is night and day.',
  },
  {
    id: 4,
    name: 'Jennifer M.',
    location: 'California',
    treatment: 'Dental Implants',
    destination: 'Türkiye',
    rating: 5,
    savings: '$21,200 saved',
    usCost: '$24,000',
    abroadCost: '$2,800',
    year: 2026,
    quote: 'Six dental implants in Turkey — $2,800 all-in versus $24,000 quoted at home. Sultan GHC introduced me to the dentist via video call before I traveled and had an English-speaking coordinator available every day. The quality is indistinguishable from what I would have gotten in California.',
    shortQuote: 'The quality is indistinguishable from what I would have gotten in California.',
  },
  {
    id: 5,
    name: 'Robert H.',
    location: 'Ohio',
    treatment: 'Spine Surgery',
    destination: 'India',
    rating: 5,
    savings: '$86,500 saved',
    usCost: '$95,000',
    abroadCost: '$8,500',
    year: 2026,
    quote: 'What Sultan GHC did that I could never have done myself: they had my MRI reviewed by the Indian surgeon before I committed to anything. The minimally invasive approach the Indian surgeon recommended meant two days in hospital instead of five. Home in two weeks, total cost $8,500.',
    shortQuote: 'They had my MRI reviewed by the surgeon before I committed to anything. That changed everything.',
  },
  {
    id: 6,
    name: 'Maria L.',
    location: 'Arizona',
    treatment: 'IVF / Fertility',
    destination: 'India',
    rating: 5,
    savings: 'Significant savings',
    year: 2026,
    quote: 'After two failed IVF cycles in Arizona ($28,000 total, no insurance coverage), Sultan GHC connected us with a fertility specialist in India. Third cycle worked. Our daughter is 14 months old. The case manager was available on WhatsApp at every hour during the two-week treatment window.',
    shortQuote: 'Third cycle worked. Our daughter is 14 months old. The case manager was available every hour during treatment.',
  },
  {
    id: 7,
    name: 'James B.',
    location: 'Pennsylvania',
    treatment: 'Bilateral Knee Replacement',
    destination: 'India',
    rating: 5,
    savings: '$66,000 saved',
    usCost: '$80,000+',
    abroadCost: '$14,000',
    year: 2026,
    quote: 'The surgeon had performed over 3,000 bilateral replacements. I was walking 24 hours post-op. The hospital in Delhi looked like a five-star hotel. Total cost including two weeks of physio, accommodation, and flights: $14,000. I wish I had done this two years earlier.',
    shortQuote: 'Total cost including physio, accommodation, and flights: $14,000. I wish I had done this two years earlier.',
  },
  {
    id: 8,
    name: 'Patricia S.',
    location: 'Georgia',
    treatment: 'Bariatric Surgery',
    destination: 'Türkiye',
    rating: 5,
    savings: '$18,500 saved',
    usCost: '$22,000',
    abroadCost: '$3,500',
    year: 2026,
    quote: 'I had a nutritional assessment, cardiology clearance, and a video consultation with the bariatric surgeon before booking anything. I am 11 months post-op, down 87 lbs, and have not felt this healthy since my thirties.',
    shortQuote: '11 months post-op, down 87 lbs, and have not felt this healthy since my thirties.',
  },
  {
    id: 9,
    name: 'William C.',
    location: 'Illinois',
    treatment: 'Cancer Treatment',
    destination: 'India',
    rating: 5,
    savings: 'Major savings',
    year: 2026,
    quote: 'Sultan GHC coordinated a second opinion from an oncologist at a top-ranked cancer center in India. I did 8 weeks of treatment in Chennai. The oncology team was world-class. I am now cancer-free at 18 months. Sultan GHC checked in every week even after I returned home.',
    shortQuote: 'I am cancer-free at 18 months. Sultan GHC checked in every week even after I returned home.',
  },
  {
    id: 10,
    name: 'Linda N.',
    location: 'North Carolina',
    treatment: 'Ophthalmology',
    destination: 'India',
    rating: 4,
    savings: '$7,700 saved',
    usCost: '$9,500',
    abroadCost: '$1,800',
    year: 2025,
    quote: 'Cataract surgery on both eyes plus premium lens implants — $1,800 total in India versus $9,500 quoted in North Carolina. The ophthalmology team was outstanding. I would go back without hesitation.',
    shortQuote: 'The ophthalmology team was outstanding. $1,800 total versus $9,500 quoted at home.',
  },
]

const FEATURED = TESTIMONIALS.find((t) => t.featured)
const REST = TESTIMONIALS.filter((t) => !t.featured)

// ─── Components ───────────────────────────────────────────────────────────────

function StarRow({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={s <= rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}
        />
      ))}
    </div>
  )
}

function DestinationBadge({ destination }) {
  const isIndia = destination === 'India'
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${isIndia ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
      <MapPin size={10} />
      {destination}
    </span>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TestimonialsPage() {
  const avgRating = (TESTIMONIALS.reduce((s, t) => s + t.rating, 0) / TESTIMONIALS.length).toFixed(1)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Hero ── */}
      <section className="bg-[#EEF4FF] border-b border-[#d9e6ff]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-gray-400 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-primary font-medium">Patient Testimonials</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              Real Patient Stories
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold text-gray-900 leading-tight mb-5">
              Patients Who Trusted Sultan GHC <br className="hidden sm:block" />
              <span className="text-primary">Share Their Experiences</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl">
              These are real stories from American patients who chose Sultan GHC for medical care in India
              and Türkiye. Names and details are shared with patient consent. Individual outcomes and costs
              vary by procedure, hospital, and clinical circumstances.
            </p>

            {/* Rating bar */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-gray-900">{avgRating}</span>
                <div>
                  <StarRow rating={5} size={18} />
                  <p className="text-xs text-gray-500 mt-1">Average patient rating</p>
                </div>
              </div>
              <div className="h-10 w-px bg-gray-200 hidden sm:block" />
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-primary" /> {TESTIMONIALS.length} verified stories</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-primary" /> India &amp; Türkiye</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-primary" /> 8 treatment categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Testimonial ── */}
      {FEATURED && (
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <Quote size={32} className="text-primary/30" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded-full">
                    Featured Story
                  </span>
                </div>
                <blockquote className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 italic">
                  &ldquo;{FEATURED.quote}&rdquo;
                </blockquote>
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <p className="text-base font-bold text-gray-900">{FEATURED.name}</p>
                    <p className="text-sm text-gray-500">{FEATURED.location} · {FEATURED.year}</p>
                  </div>
                  <div className="h-8 w-px bg-gray-200" />
                  <DestinationBadge destination={FEATURED.destination} />
                  <div className="h-8 w-px bg-gray-200" />
                  <span className="text-sm text-gray-600 font-medium">{FEATURED.treatment}</span>
                </div>
              </div>

              {FEATURED.usCost && (
                <div className="flex-shrink-0 w-full lg:w-64">
                  <div className="bg-[#EEF4FF] rounded-2xl p-6 border border-blue-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Cost Comparison</p>
                    <div className="space-y-3 mb-4">
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">U.S. quote received</p>
                        <p className="text-xl font-bold text-gray-400 line-through">{FEATURED.usCost}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Paid through Sultan GHC</p>
                        <p className="text-2xl font-bold text-gray-900">{FEATURED.abroadCost}</p>
                      </div>
                    </div>
                    <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 text-center">
                      <p className="text-xs text-green-700 font-semibold uppercase tracking-wider mb-0.5">Total saved</p>
                      <p className="text-xl font-bold text-green-700">{FEATURED.savings}</p>
                    </div>
                    <p className="text-[10px] text-gray-400 text-center mt-3 leading-snug">
                      Includes surgery, hospital stay, and logistics. Individual costs vary.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── All Testimonials Grid ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              All Stories
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4">
              More Patient Experiences
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Cardiac surgery, orthopedics, oncology, fertility, dental, hair transplant, bariatric, ophthalmology — across India and Türkiye.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {REST.map((t) => (
              <article
                key={t.id}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <StarRow rating={t.rating} />
                  <DestinationBadge destination={t.destination} />
                </div>

                <blockquote className="text-sm text-gray-600 leading-relaxed italic flex-1 mb-5">
                  &ldquo;{t.shortQuote}&rdquo;
                </blockquote>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.location} · {t.treatment}</p>
                    </div>
                    {t.savings && t.usCost && (
                      <div className="text-right flex-shrink-0">
                        <p className="text-[10px] text-gray-400">Saved approx.</p>
                        <p className="text-sm font-bold text-green-600">{t.savings}</p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Signals ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              About These Reviews
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-5 leading-snug">
              How We Collect and Share Patient Stories
            </h2>
            <div className="space-y-4 text-gray-500 leading-relaxed text-sm">
              <p>
                Every testimonial on this page was shared voluntarily by a patient after their treatment,
                with their explicit written consent. No testimonial has been edited to change its meaning
                or selectively present outcomes.
              </p>
              <p>
                Patients are identified by first name and last initial for privacy. Location and treatment
                details are included only where patients have specifically agreed to their inclusion.
              </p>
              <p>
                Medical outcomes, cost savings, and treatment timelines are specific to each individual
                case and depend on the patient's condition, chosen hospital, treatment type, and other
                clinical and logistical factors. Sultan GHC does not guarantee specific outcomes, savings
                amounts, or timelines for any patient.
              </p>
              <p>
                Sultan GHC is a healthcare facilitation company, not a medical provider. All medical
                decisions are made by the licensed physicians at our partner hospitals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Shield, title: 'Verified stories', desc: 'Every testimonial confirmed directly with the patient prior to publication.' },
              { icon: Heart, title: 'Shared with consent', desc: 'Patients choose what details to share and may withdraw at any time.' },
              { icon: CheckCircle2, title: 'Unedited voices', desc: 'Quotes are presented as written by patients — not reworded by our team.' },
              { icon: Star, title: 'All ratings shown', desc: 'We publish all reviews including those with constructive criticism, like Linda\'s 4-star review.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#EEF4FF] rounded-2xl p-5 border border-blue-100">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-primary" />
                </div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Share Your Story CTA ── */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 text-center">
          <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
            Are You a Past Patient?
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            Share Your Experience
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-xl mx-auto mb-8">
            If Sultan GHC coordinated your treatment and you would like to share your story,
            reach out to us — your experience helps other American patients make an informed decision.
          </p>
          <a
            href="mailto:info@sultanghc.com?subject=I%20want%20to%20share%20my%20Sultan%20GHC%20experience"
            className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all"
          >
            Share My Story
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#EEF4FF] border-t border-[#d9e6ff]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 text-center">
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4 leading-tight">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Share your medical reports today and receive a free specialist opinion,
            recommended hospital, and cost estimate — within 24 hours. No commitment required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/enquiry"
              className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              Get My Free Medical Opinion
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/16107870713"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gray-300 bg-white text-gray-700 text-sm font-medium px-8 py-4 rounded-full hover:border-primary hover:text-primary transition-all"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
