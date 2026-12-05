import Link from 'next/link'
import {
  CheckCircle, ArrowRight, Globe, Heart, Phone,
  ChevronDown, Award, MapPin, Plane, FileText
} from 'lucide-react'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  title: 'Medical Treatment Abroad for Kenyan Patients | Sultan GHC',
  description:
    'Kenyan patients access affordable, world-class treatment in India and Turkey through Sultan GHC — visa support, hospital selection, and end-to-end care coordination.',
  alternates: { canonical: 'https://www.sultanghc.com/patients/africa/kenya' },
  openGraph: {
    title: 'Medical Treatment Abroad for Kenyan Patients | Sultan GHC',
    description:
      'Kenyan patients access affordable, world-class treatment in India and Turkey through Sultan GHC — visa support, hospital selection, and end-to-end care coordination.',
    url: 'https://www.sultanghc.com/patients/africa/kenya',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Treatment Abroad for Kenyan Patients | Sultan GHC',
    description:
      'Kenyan patients access world-class treatment in India and Turkey through Sultan GHC. Free consultation.',
  },
}

// ─── Image Placeholder ────────────────────────────────────────────────────────
function ImagePlaceholder({ prompt, label, aspectRatio = '16/9', className = '' }) {
  return (
    <div
      className={`w-full bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl flex flex-col items-center justify-center p-8 border-2 border-dashed border-red-200 ${className}`}
      style={{ aspectRatio }}
      role="img"
      aria-label={label}
    >
      <div className="text-center max-w-lg">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-red-700 mb-2">{label}</p>
        <p className="text-xs text-red-500 leading-relaxed italic">Image prompt: {prompt}</p>
      </div>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const costComparisons = [
  { treatment: 'Open Heart Surgery (CABG)',  kenya: 'USD 25,000–45,000', india: 'USD 7,000–12,000',  turkey: 'USD 12,000–18,000' },
  { treatment: 'Knee Replacement',           kenya: 'USD 12,000–20,000', india: 'USD 5,500–8,500',   turkey: 'USD 7,000–11,000' },
  { treatment: 'Cancer Chemotherapy',        kenya: 'USD 15,000–35,000', india: 'USD 6,000–18,000',  turkey: 'USD 10,000–25,000' },
  { treatment: 'IVF / Fertility',            kenya: 'USD 4,000–8,000',   india: 'USD 3,000–5,000',   turkey: 'USD 4,000–7,000' },
  { treatment: 'Liver Transplant',           kenya: 'Not available',     india: 'USD 25,000–40,000', turkey: 'Not widely available' },
  { treatment: 'Neurosurgery (Brain)',       kenya: 'USD 15,000–30,000', india: 'USD 6,000–12,000',  turkey: 'USD 10,000–18,000' },
]

const popularTreatments = [
  { name: 'Cardiology & Cardiac Surgery',   desc: 'Open heart surgery, bypass, valve replacement, angioplasty, stenting' },
  { name: 'Oncology & Cancer Treatment',     desc: 'Chemotherapy, radiation, targeted therapy, bone marrow transplantation' },
  { name: 'Kidney Transplant',               desc: 'Living-donor kidney transplantation with comprehensive pre/post-op care' },
  { name: 'Orthopaedics & Joint Surgery',    desc: 'Hip/knee replacement, spine surgery, sports injuries, arthroscopy' },
  { name: 'Neurology & Neurosurgery',        desc: 'Brain tumour surgery, spinal cord treatment, stroke rehabilitation' },
  { name: 'Fertility & IVF',                 desc: 'IVF, male infertility treatment, egg freezing, reproductive endocrinology' },
]

const travelInfo = [
  {
    icon: <Plane size={20} className="text-primary" />,
    title: 'Direct Flights from Nairobi',
    desc: 'Air India and Kenya Airways operate direct or one-stop flights from Nairobi (NBO) to Delhi and Mumbai in approximately 7–9 hours — among the shortest Africa-to-India routes.',
  },
  {
    icon: <FileText size={20} className="text-primary" />,
    title: 'Indian Medical Visa (MV)',
    desc: "Apply at the Indian High Commission in Nairobi. With a hospital invitation letter from Sultan GHC, MV visas for Kenyan nationals are typically processed in 3–5 working days.",
  },
  {
    icon: <Globe size={20} className="text-primary" />,
    title: 'Türkiye — Visa on Arrival',
    desc: "Kenyan citizens traveling to Türkiye may apply for an e-Visa or receive a visa on arrival at Turkish airports, subject to current regulations. We confirm current requirements before you book.",
  },
  {
    icon: <MapPin size={20} className="text-primary" />,
    title: 'Hospital Near Accommodation',
    desc: 'Partner hotels and hospital guesthouses within 5–10 minutes of your treating hospital are pre-booked for you and your companion before you arrive.',
  },
]

const faqs = [
  {
    q: 'What is the best hospital in India for Kenyan patients?',
    a: "The best hospital depends on your specific medical condition. Nairobi–to–Chennai and Delhi routes are most popular due to direct flights. Apollo Hospitals (Chennai/Delhi), Fortis Gurgaon, and Medanta are among the most experienced with East African patients. For cancer treatment, Tata Memorial and Max Healthcare are outstanding. Sultan GHC matches you to the right hospital based on your diagnosis — not just name recognition.",
  },
  {
    q: 'How do Kenyan patients apply for an Indian Medical Visa?',
    a: "You apply at the Indian High Commission in Nairobi. Required documents include your passport, completed application form, hospital invitation letter (which Sultan GHC helps you obtain from your matched hospital), medical reports, proof of financial means, and passport photos. Medical Visas (MV) allow multiple entries and are typically issued within 3–5 working days.",
  },
  {
    q: 'What is the typical flight time from Nairobi to India?',
    a: "Direct flights from Nairobi (NBO) to Delhi (DEL) take approximately 7 hours on Air India. Direct flights to Mumbai are approximately 7–8 hours. With a one-stop connection via Dubai or Addis Ababa, total travel times are 9–12 hours depending on routing.",
  },
  {
    q: 'Is liver transplant available for Kenyan patients in India?',
    a: "Yes. India is one of the most experienced countries in the world for living-donor liver transplantation, performing procedures that are not available in Kenya. Medanta, Apollo, and Gleneagles Global are our top referral partners for liver transplant. Sultan GHC guides Kenyan families through the living-donor evaluation and transplant coordination process.",
  },
  {
    q: 'Can Kenyan patients receive cancer treatment in India that is not available in Kenya?',
    a: "Yes. Indian hospitals offer advanced oncology treatments including proton therapy, CAR-T cell therapy, targeted immunotherapy, and robotic-assisted cancer surgery — technologies that are not yet widely available in Kenya. For complex cases, the difference in available treatment options can be significant.",
  },
  {
    q: 'What does Sultan GHC charge Kenyan patients?',
    a: "Sultan GHC does not charge Kenyan patients any service or coordination fees. Our facilitation fee is paid by the hospital upon treatment confirmation — not by you. The hospital quotes you the same price whether or not you come through Sultan GHC. This is transparently disclosed.",
  },
]

// ─── Page Component ───────────────────────────────────────────────────────────
export default function KenyaPatientPage() {

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://www.sultanghc.com' },
      { '@type': 'ListItem', position: 2, name: 'Patients', item: 'https://www.sultanghc.com/patients' },
      { '@type': 'ListItem', position: 3, name: 'Africa',   item: 'https://www.sultanghc.com/patients/africa' },
      { '@type': 'ListItem', position: 4, name: 'Kenya',    item: 'https://www.sultanghc.com/patients/africa/kenya' },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://www.sultanghc.com/patients/africa/kenya',
    url: 'https://www.sultanghc.com/patients/africa/kenya',
    name: 'Medical Treatment Abroad for Kenyan Patients | Sultan GHC',
    description: 'Kenyan patients access affordable, world-class treatment in India and Turkey through Sultan GHC.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient', geographicArea: { '@type': 'Country', name: 'Kenya' } },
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
            <li><Link href="/patients/africa" className="hover:text-primary transition-colors">Africa</Link></li>
            <li aria-hidden="true" className="text-gray-300">/</li>
            <li className="text-gray-800 font-medium" aria-current="page">Kenya</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="bg-white pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-red-50 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                🇰🇪 Kenyan Patients
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Expert Medical Care,<br />
                <span className="text-primary">Just 7 Hours Away.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Kenya has one of East Africa's best healthcare systems — but for complex procedures, Kenyan patients increasingly travel to India and Türkiye for specialist expertise, advanced technology, and significant cost savings. Sultan GHC makes that journey safe, smooth, and successful.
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
                  <p className="text-2xl font-bold text-gray-900">~7 hrs</p>
                  <p className="text-xs text-gray-500 mt-0.5">Nairobi to Delhi (direct)</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">60–80%</p>
                  <p className="text-xs text-gray-500 mt-0.5">Typical cost savings</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">JCI</p>
                  <p className="text-xs text-gray-500 mt-0.5">Accredited hospitals</p>
                </div>
              </div>
            </div>
            <div>
              <ImagePlaceholder
                label="Kenyan patient consulting with Indian oncologist in modern hospital"
                prompt="A warm, professional photograph of a Kenyan woman (40s) seated in a modern Indian hospital consultation room, speaking with a confident Indian oncologist or specialist. Medical charts or scans visible on a monitor nearby. Bright, clean, contemporary clinical environment. The mood is calm, hopeful, and professional. No text overlay."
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Most Requested Treatments by Kenyan Patients</h2>
            <p className="text-gray-600 leading-relaxed">
              Kenyan patients seek specialist care for a wide range of conditions — from complex cardiac surgery to advanced cancer treatment and organ transplantation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTreatments.map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center mb-3">
                  <Heart size={16} className="text-red-400" />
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

      {/* ── Cost Comparison ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cost Comparison: Kenya vs. India vs. Türkiye</h2>
            <p className="text-gray-600 leading-relaxed">
              For many procedures, treatment in India — including flights and hotel from Nairobi — costs less than the equivalent private hospital procedure in Kenya. Some advanced procedures are simply unavailable in Kenya.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F7FA] border-b border-gray-100">
                  <th className="text-left px-5 py-4 font-semibold text-gray-700">Treatment</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">Kenya (Private)</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">India</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">Türkiye</th>
                </tr>
              </thead>
              <tbody>
                {costComparisons.map((row, i) => (
                  <tr key={row.treatment} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFF]'}>
                    <td className="px-5 py-3.5 font-medium text-gray-900">{row.treatment}</td>
                    <td className="px-5 py-3.5 text-center text-gray-500">{row.kenya}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700 font-medium">{row.india}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700">{row.turkey}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            Prices are approximate USD ranges as of 2024–2025. Indian prices include surgery, hospital stay, and specialist fees. Kenyan prices sourced from leading Nairobi private hospitals. Sultan GHC provides personalized estimates after reviewing your reports.
          </p>
        </div>
      </section>

      {/* ── Travel & Visa ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Travel & Visa Guide for Kenyan Patients</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Kenya has excellent air connections to India — one of the best in sub-Saharan Africa. Sultan GHC guides you through every logistical step so your journey is stress-free.
              </p>
              <div className="space-y-4">
                {travelInfo.map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-1">{title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ImagePlaceholder
                label="Modern Nairobi airport departure hall or flight path to India visualization"
                prompt="A clean, professional photograph of a modern East African international airport terminal — bright, airy, and contemporary. A well-dressed Kenyan couple (50s) are at a departure gate, calm and prepared. The terminal windows show a jet aircraft outside. The mood is positive and organized. No text overlay."
                aspectRatio="4/3"
              />
              <div className="mt-5 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-sm font-semibold text-gray-900 mb-2">Useful Links</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <span>Indian High Commission, Nairobi: <span className="font-medium">hcinarobi.gov.in</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <Link href="/visa-guide/india" className="text-primary font-semibold hover:underline">Sultan GHC India Visa Guide →</Link>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <Link href="/visa-guide/turkey" className="text-primary font-semibold hover:underline">Sultan GHC Türkiye Travel Guide →</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Sultan GHC ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Kenyan Patients Choose Sultan GHC</h2>
            <p className="text-gray-600 leading-relaxed">
              Medical travel from Kenya to India is well-established — but navigating it alone is risky. Sultan GHC provides end-to-end guidance, hospital accountability, and 24/7 patient support.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'No Agent Fees',                 desc: "Sultan GHC charges Kenyan patients nothing. Our coordination fee is paid by the hospital — not by you." },
              { title: 'Firm All-Inclusive Pricing',    desc: "You receive a complete cost breakdown in USD before you book. No surprises on arrival." },
              { title: 'Only JCI-Accredited Hospitals', desc: "We only partner with internationally accredited hospitals. Every facility has been vetted for quality, outcomes, and patient safety." },
              { title: 'Swahili & English Support',     desc: "Our coordination team is English-speaking. Many of our Indian partner hospitals have Swahili-speaking staff for East African patients." },
              { title: 'Free Case Evaluation',          desc: "Share your reports for a free review. We tell you honestly whether traveling for treatment makes sense for your condition." },
              { title: '90-Day Post-Treatment Support', desc: "After you return to Kenya, Sultan GHC remains your contact for follow-up coordination with your treating surgeon." },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-[#F5F7FA] rounded-2xl p-6 border border-gray-100">
                <CheckCircle size={20} className="text-green-500 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-center mb-10">Common questions from Kenyan patients planning their medical journey.</p>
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

      {/* ── Related Pages ── */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-sm font-semibold text-gray-700 mb-4">Related Guides</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/patients/africa" className="text-sm text-primary bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full transition-colors">← Africa Patient Hub</Link>
            <Link href="/patients/africa/nigeria" className="text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">Nigeria Patient Guide</Link>
            <Link href="/visa-guide/india" className="text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">India Medical Visa Guide</Link>
            <Link href="/hospitals/india" className="text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">Hospitals in India</Link>
            <Link href="/hospitals/turkey" className="text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">Hospitals in Türkiye</Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-primary py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <Award size={36} className="text-white/80 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Start Your Medical Journey Today</h2>
          <p className="text-white/80 mb-8 leading-relaxed">
            Share your medical reports with us. Within 24 hours, a patient care coordinator will review your case and provide hospital recommendations, treatment options, and an all-inclusive cost estimate — completely free of charge.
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
