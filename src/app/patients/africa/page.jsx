import Link from 'next/link'
import {
  CheckCircle, ArrowRight, Globe, Heart, Users, Phone,
  Star, ChevronDown, Award, MapPin, Languages
} from 'lucide-react'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  title: 'Medical Tourism from Africa — India & Turkey | Sultan GHC',
  description:
    'African patients access JCI-accredited hospitals in India and Turkey through Sultan GHC. Visa support, care coordination, and end-to-end guidance. Free consultation.',
  alternates: { canonical: 'https://www.sultanghc.com/patients/africa' },
  openGraph: {
    title: 'Medical Tourism from Africa — India & Turkey | Sultan GHC',
    description:
      'African patients access JCI-accredited hospitals in India and Turkey through Sultan GHC. Visa support, care coordination, and end-to-end guidance.',
    url: 'https://www.sultanghc.com/patients/africa',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Tourism from Africa — India & Turkey | Sultan GHC',
    description:
      'African patients access JCI-accredited hospitals in India and Turkey through Sultan GHC. Free consultation.',
  },
}

// ─── Image Placeholder ────────────────────────────────────────────────────────
function ImagePlaceholder({ prompt, label, aspectRatio = '16/9', className = '' }) {
  return (
    <div
      className={`w-full bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-200 ${className}`}
      style={{ aspectRatio }}
      role="img"
      aria-label={label}
    >
      <div className="text-center max-w-lg">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-blue-700 mb-2">{label}</p>
        <p className="text-xs text-blue-500 leading-relaxed italic">Image prompt: {prompt}</p>
      </div>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const countryCards = [
  {
    flag: '🇳🇬',
    country: 'Nigeria',
    desc: 'Nigeria\'s largest patient community seeking treatment abroad. We provide dedicated coordination in English with deep expertise in Nigerian patient journeys.',
    href: '/patients/africa/nigeria',
    cta: 'Nigeria Patient Guide',
  },
  {
    flag: '🇰🇪',
    country: 'Kenya',
    desc: 'Kenyan patients benefit from India\'s geographic proximity and direct flight connections. Specialist care for cardiology, oncology, and orthopaedics.',
    href: '/patients/africa/kenya',
    cta: 'Kenya Patient Guide',
  },
  {
    flag: '🌍',
    country: 'Other African Countries',
    desc: 'We serve patients from Ghana, Uganda, Tanzania, Ethiopia, Zambia, Zimbabwe, Cameroon, and across sub-Saharan Africa. Contact us for country-specific guidance.',
    href: '/enquiry',
    cta: 'Get Started',
  },
]

const popularTreatments = [
  { name: 'Cardiology & Cardiac Surgery',       desc: 'Bypass surgery, valve repair, angioplasty, electrophysiology' },
  { name: 'Oncology & Cancer Treatment',         desc: 'Chemotherapy, radiation, immunotherapy, targeted therapy' },
  { name: 'Orthopaedics',                        desc: 'Hip and knee replacement, spine surgery, sports injuries' },
  { name: 'Fertility & IVF',                     desc: 'IVF, egg donation, surrogacy (where legally permitted), infertility treatment' },
  { name: 'Neurology & Neurosurgery',            desc: 'Brain tumour surgery, epilepsy treatment, stroke rehabilitation' },
  { name: 'Kidney & Liver Transplantation',      desc: 'Living-donor transplants with world-class surgical teams' },
]

const whyAfrica = [
  {
    title: 'Decades of Africa-to-India Medical Travel',
    desc: 'Indian hospitals have served African patients for over 30 years. Many hospitals have dedicated African patient coordinators, Swahili and Hausa-speaking interpreters, and culturally sensitive dietary and religious support.',
  },
  {
    title: 'Direct Flights & Shorter Distance',
    desc: 'From Nairobi, Lagos, and Accra, direct or one-stop flights to Mumbai, Delhi, and Chennai are available in 7–12 hours — shorter than flying to Europe or the U.S. for treatment.',
  },
  {
    title: 'All-Inclusive Pricing with Transparent Costs',
    desc: 'Our partner hospitals provide firm, all-inclusive price packages. No surprise bills. No hidden charges. You know exactly what you will pay before you book.',
  },
  {
    title: 'Full Visa & Travel Support',
    desc: 'We guide patients through the Indian Medical Visa (MV) application process and the Turkish e-Visa process — including documentation, invitation letters from hospitals, and attendant visas for companions.',
  },
]

const faqs = [
  {
    q: 'Why do African patients choose India and Türkiye over staying in Africa for treatment?',
    a: 'India and Türkiye offer JCI-accredited hospitals with advanced technology — robotic surgery, proton therapy, complex transplantation — that is not yet widely available across sub-Saharan Africa. The quality gap, combined with competitive pricing and shorter wait times, makes medical travel a practical and common choice for serious conditions.',
  },
  {
    q: 'What is the medical visa process for African patients traveling to India?',
    a: "Indian Medical Visas (MV) are issued specifically for patients traveling for treatment. Sultan GHC provides a hospital invitation/recommendation letter, which is a required document for the application. Most African patients receive visas within 3–7 working days at their nearest Indian High Commission or Consulate.",
  },
  {
    q: 'Are there African patient coordinators at your partner hospitals?',
    a: "Yes. Many of our Indian partner hospitals — particularly Apollo, Fortis, Medanta, and Aster — have dedicated African patient wings and coordinators who speak English and other languages including Swahili, Hausa, and French. They assist with cultural, dietary, and religious needs throughout the stay.",
  },
  {
    q: 'What payment methods do African patients use?',
    a: "Most African patients pay in USD via international bank transfer, Western Union, or online payment. Some hospitals accept card payments. Sultan GHC provides an itemized cost estimate in USD upfront. We do not accept payments — all fees go directly to the hospital.",
  },
  {
    q: 'Can a family member travel with the patient?',
    a: "Yes. Indian Medical Visas can include an attendant visa for up to two companions. We coordinate accommodation for patients and companions near the hospital. Many hospitals also have on-site guesthouses.",
  },
]

// ─── Page Component ───────────────────────────────────────────────────────────
export default function AfricaHubPage() {

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://www.sultanghc.com' },
      { '@type': 'ListItem', position: 2, name: 'Patients', item: 'https://www.sultanghc.com/patients' },
      { '@type': 'ListItem', position: 3, name: 'Africa',   item: 'https://www.sultanghc.com/patients/africa' },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://www.sultanghc.com/patients/africa',
    url: 'https://www.sultanghc.com/patients/africa',
    name: 'Medical Tourism from Africa — India & Turkey | Sultan GHC',
    description: 'African patients access JCI-accredited hospitals in India and Turkey through Sultan GHC.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient', geographicArea: { '@type': 'Place', name: 'Africa' } },
    publisher: { '@id': 'https://www.sultanghc.com/#organization' },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="bg-[#F5F7FA] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li aria-hidden="true" className="text-gray-300">/</li>
            <li><Link href="/patients" className="hover:text-primary transition-colors">Patients</Link></li>
            <li aria-hidden="true" className="text-gray-300">/</li>
            <li className="text-gray-800 font-medium" aria-current="page">Africa</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="bg-white pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Globe size={12} />
                Africa Patient Hub
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Expert Healthcare<br />
                <span className="text-primary">For African Patients.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Thousands of African patients travel to India and Türkiye every year for high-quality, affordable specialist care. Sultan GHC is your trusted partner — handling every detail of your medical journey from first consultation to safe return home.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Start My Medical Journey
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/16107870713"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-medium px-6 py-3.5 rounded-full hover:border-green-500 hover:text-green-600 transition-all"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">30+</p>
                  <p className="text-xs text-gray-500 mt-0.5">Years Africa–India medical travel</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">JCI</p>
                  <p className="text-xs text-gray-500 mt-0.5">Accredited hospitals</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">24/7</p>
                  <p className="text-xs text-gray-500 mt-0.5">Patient support</p>
                </div>
              </div>
            </div>
            <div>
              <ImagePlaceholder
                label="African patient at modern Indian hospital with coordinator"
                prompt="A warm, professional photograph showing an African patient (Nigerian or Kenyan, male, 50s) smiling warmly alongside an Indian medical coordinator or nurse in a bright, modern hospital corridor. World-class hospital environment — clean, contemporary, well-lit. The mood is positive, reassuring, and human. Editorial photography style."
                aspectRatio="4/3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Country Cards ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Country-Specific Guides</h2>
            <p className="text-gray-600 leading-relaxed">
              Select your country for a detailed guide covering visa requirements, travel logistics, treatment costs, and Sultan GHC's country-specific support services.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {countryCards.map(({ flag, country, desc, href, cta }) => (
              <div key={country} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col">
                <p className="text-4xl mb-4">{flag}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{country}</h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-6">{desc}</p>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline"
                >
                  {cta} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why India & Turkey ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why African Patients Trust Indian & Turkish Hospitals</h2>
              <div className="space-y-6">
                {whyAfrica.map(({ title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <CheckCircle size={20} className="text-green-500 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ImagePlaceholder
                label="Map showing flight routes from Africa to India and Turkey"
                prompt="A clean, modern infographic-style world map highlighting Africa and showing dotted flight-path arcs connecting Lagos (Nigeria), Nairobi (Kenya), and Accra (Ghana) to Mumbai, Delhi (India) and Istanbul (Turkey). Blue and teal color scheme. Minimal, editorial design with the continents in soft grey and flight paths in a bright primary blue. No text overlay needed."
                aspectRatio="4/3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular Treatments ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Most Requested Treatments</h2>
            <p className="text-gray-600 leading-relaxed">
              African patients seek specialist care across a wide range of conditions. Our partner hospitals offer comprehensive treatment programmes for all major specialties.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTreatments.map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
                  <Heart size={16} className="text-primary" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">{name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/treatments" className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1">
              View All 20 Treatment Specialties <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Cultural & Language Support ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImagePlaceholder
                label="African patient with hospital interpreter and Indian doctor"
                prompt="A warm, candid photograph of a smiling African female patient (Kenyan, 40s) in a modern hospital consultation room, speaking through an interpreter to an Indian specialist doctor. The room is bright and professional. All three people are engaged and comfortable. The scene conveys compassion, cultural sensitivity, and professional care."
                aspectRatio="4/3"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Language, Culture & Comfort — We Think of Everything</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Being far from home while receiving medical treatment can be stressful. Our partner hospitals and coordination team go to great lengths to ensure African patients feel supported, understood, and comfortable throughout their stay.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Languages size={18} className="text-primary" />, label: 'Language Support', sub: 'Interpreters for English, French, Swahili, Hausa, and other African languages' },
                  { icon: <Heart size={18} className="text-primary" />,    label: 'Halal & Religious Dietary Needs', sub: 'Halal meals available at all partner hospitals; prayer rooms on-site' },
                  { icon: <MapPin size={18} className="text-primary" />,   label: 'Accommodation Near the Hospital', sub: 'Partner hotels and hospital guesthouses within 5–10 minutes of the ward' },
                  { icon: <Users size={18} className="text-primary" />,    label: 'Dedicated African Patient Coordinator', sub: 'A Sultan GHC coordinator familiar with African patient needs throughout your journey' },
                ].map(({ icon, label, sub }) => (
                  <div key={label} className="flex items-start gap-3 p-4 bg-[#F5F7FA] rounded-xl">
                    <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                      {icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{label}</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-center mb-10">Common questions from African patients planning their medical journey.</p>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border border-gray-100 rounded-2xl bg-white overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                  <span className="font-semibold text-gray-900 text-[15px]">{q}</span>
                  <ChevronDown size={18} className="text-gray-400 shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed text-sm">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-primary py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <Award size={36} className="text-white/80 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-white/80 mb-8 leading-relaxed">
            Share your medical reports with us. Within 24 hours, a patient care coordinator will review your case and provide a personalized hospital recommendation and cost estimate — free of charge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-full hover:bg-blue-50 transition-all"
            >
              Request Free Consultation
              <ArrowRight size={16} />
            </Link>
            <a
              href="tel:+16107870713"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-medium px-8 py-4 rounded-full hover:border-white/60 transition-all"
            >
              <Phone size={16} />
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
