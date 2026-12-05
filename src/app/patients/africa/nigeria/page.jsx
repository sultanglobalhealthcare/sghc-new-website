import Link from 'next/link'
import {
  CheckCircle, ArrowRight, Globe, Heart, Phone,
  ChevronDown, Award, MapPin, Plane, FileText, DollarSign
} from 'lucide-react'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  title: 'Medical Treatment Abroad for Nigerian Patients | Sultan GHC',
  description:
    'Nigerian patients access affordable, world-class treatment in India and Turkey through Sultan GHC — visa support, hospital selection, and end-to-end care coordination.',
  alternates: { canonical: 'https://www.sultanghc.com/patients/africa/nigeria' },
  openGraph: {
    title: 'Medical Treatment Abroad for Nigerian Patients | Sultan GHC',
    description:
      'Nigerian patients access affordable, world-class treatment in India and Turkey through Sultan GHC — visa support, hospital selection, and end-to-end care coordination.',
    url: 'https://www.sultanghc.com/patients/africa/nigeria',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Treatment Abroad for Nigerian Patients | Sultan GHC',
    description:
      'Nigerian patients access world-class treatment in India and Turkey through Sultan GHC. Free consultation.',
  },
}

// ─── Image Placeholder ────────────────────────────────────────────────────────
function ImagePlaceholder({ prompt, label, aspectRatio = '16/9', className = '' }) {
  return (
    <div
      className={`w-full bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl flex flex-col items-center justify-center p-8 border-2 border-dashed border-green-200 ${className}`}
      style={{ aspectRatio }}
      role="img"
      aria-label={label}
    >
      <div className="text-center max-w-lg">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-green-700 mb-2">{label}</p>
        <p className="text-xs text-green-500 leading-relaxed italic">Image prompt: {prompt}</p>
      </div>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const costComparisons = [
  { treatment: 'Open Heart Surgery (CABG)',  nigeria: 'USD 20,000–35,000', india: 'USD 7,000–12,000',  turkey: 'USD 12,000–18,000' },
  { treatment: 'Knee Replacement',           nigeria: 'USD 10,000–18,000', india: 'USD 5,500–8,500',   turkey: 'USD 7,000–11,000' },
  { treatment: 'Cancer Chemotherapy',        nigeria: 'USD 15,000–40,000', india: 'USD 6,000–18,000',  turkey: 'USD 10,000–25,000' },
  { treatment: 'IVF / Fertility',            nigeria: 'USD 5,000–10,000',  india: 'USD 3,000–5,000',   turkey: 'USD 4,000–7,000' },
  { treatment: 'Liver Transplant',           nigeria: 'USD 50,000–80,000', india: 'USD 25,000–40,000', turkey: 'Not widely available' },
  { treatment: 'Neurosurgery (Brain)',       nigeria: 'USD 15,000–30,000', india: 'USD 6,000–12,000',  turkey: 'USD 10,000–18,000' },
]

const popularTreatments = [
  { name: 'Cardiology & Cardiac Surgery', stat: 'Most requested',   desc: 'Open heart surgery, bypass, valve replacement, angioplasty' },
  { name: 'Cancer Treatment',             stat: 'High demand',      desc: 'Oncology, chemotherapy, radiation, targeted therapy, immunotherapy' },
  { name: 'Kidney Transplant',            stat: 'Specialist care',  desc: 'Living-donor kidney transplantation with world-class surgical teams' },
  { name: 'Liver Disease & Transplant',   stat: 'Complex cases',    desc: 'Hepatology, cirrhosis management, liver transplant programmes' },
  { name: 'Fertility & IVF',              stat: 'Growing demand',   desc: 'IVF, egg donation, male infertility, reproductive endocrinology' },
  { name: 'Orthopaedics',                 stat: 'Very common',      desc: 'Hip/knee replacement, spine surgery, joint reconstruction' },
]

const travelSteps = [
  {
    icon: <FileText size={20} className="text-primary" />,
    step: '1. Get a Hospital Invitation Letter',
    desc: 'Sultan GHC requests an invitation letter from your matched hospital — this is required for the Indian Medical Visa (MV) application.',
  },
  {
    icon: <Globe size={20} className="text-primary" />,
    step: '2. Apply for Your Indian Medical Visa',
    desc: 'Apply at the Indian High Commission in Abuja or the Consulate General in Lagos. MV visas are typically approved within 3–7 working days with valid hospital documentation.',
  },
  {
    icon: <Plane size={20} className="text-primary" />,
    step: '3. Book Your Flights',
    desc: 'Direct and one-stop flights connect Lagos (LOS) and Abuja (ABV) to Mumbai, Delhi, and Chennai. We help you identify the best routing based on your destination hospital.',
  },
  {
    icon: <MapPin size={20} className="text-primary" />,
    step: '4. Arrive — We Handle the Rest',
    desc: 'Airport transfer, hotel or hospital guesthouse, interpreter, and your first hospital appointment are all pre-arranged before you land.',
  },
]

const faqs = [
  {
    q: 'What is the best hospital in India for Nigerian patients?',
    a: "The best hospital depends on your specific condition. For cardiac surgery, Apollo Hospitals (Chennai/Delhi) and Fortis (Gurgaon) are among the most experienced. For oncology, Tata Memorial and Max Healthcare are outstanding. For liver and kidney transplantation, Medanta (Gurgaon) and Gleneagles Global (Chennai) have excellent outcomes. Sultan GHC matches you to the right hospital based on your diagnosis — not just name recognition.",
  },
  {
    q: 'How do Nigerian patients get an Indian Medical Visa?',
    a: "You apply at the Indian High Commission in Abuja or the Consulate General in Lagos. Required documents include your passport, completed application form, hospital invitation letter (which Sultan GHC helps you obtain), medical reports, proof of financial means, and passport photographs. The Medical Visa (category MV) allows multiple entries and is typically issued within 3–7 working days.",
  },
  {
    q: 'Is Türkiye a good option for Nigerian patients, or is India better?',
    a: "Both are excellent — the right choice depends on your treatment. India has deeper expertise in complex procedures like liver/kidney transplantation, cancer treatment, and cardiac surgery, and has served African patients for decades. Türkiye is excellent for orthopaedics, cosmetic surgery, fertility, and dental treatment — often at slightly lower cost. Sultan GHC recommends the best destination for your specific case.",
  },
  {
    q: 'Can I pay in Naira for treatment abroad?',
    a: "Hospital fees are quoted and payable in USD. Many Nigerian patients use international bank transfers (wire transfer), or platforms like Wise or Western Union. The final USD price is confirmed before any payment is made. Sultan GHC never handles patient payments — all fees go directly to the hospital.",
  },
  {
    q: 'What is the typical flight time from Lagos to India?',
    a: "Direct flights from Lagos (LOS) to Delhi are available on Air India and other carriers in approximately 10–11 hours. One-stop options via Dubai, Addis Ababa, or Doha can be faster or more affordable depending on the airline. Sultan GHC helps you identify the most convenient routing to your destination hospital city.",
  },
  {
    q: 'Do Indian hospitals have Halal food for Nigerian patients?',
    a: "Yes. All major Indian international hospitals have dedicated kitchen sections offering Halal-certified meals. This is standard for African and Middle Eastern patient services at our partner hospitals. You can confirm specific dietary requirements during the pre-admission coordination process.",
  },
]

// ─── Page Component ───────────────────────────────────────────────────────────
export default function NigeriaPatientPage() {

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://www.sultanghc.com' },
      { '@type': 'ListItem', position: 2, name: 'Patients', item: 'https://www.sultanghc.com/patients' },
      { '@type': 'ListItem', position: 3, name: 'Africa',   item: 'https://www.sultanghc.com/patients/africa' },
      { '@type': 'ListItem', position: 4, name: 'Nigeria',  item: 'https://www.sultanghc.com/patients/africa/nigeria' },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://www.sultanghc.com/patients/africa/nigeria',
    url: 'https://www.sultanghc.com/patients/africa/nigeria',
    name: 'Medical Treatment Abroad for Nigerian Patients | Sultan GHC',
    description: 'Nigerian patients access affordable, world-class treatment in India and Turkey through Sultan GHC.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient', geographicArea: { '@type': 'Country', name: 'Nigeria' } },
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
            <li className="text-gray-800 font-medium" aria-current="page">Nigeria</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="bg-white pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                🇳🇬 Nigerian Patients
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
                World-Class Treatment<br />
                <span className="text-primary">For Nigerian Patients.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Nigeria has one of the most active medical tourism communities in Africa. Each year, thousands of Nigerians travel to India and Türkiye for specialist procedures that are unavailable, overpriced, or under-resourced at home. Sultan GHC makes that journey safe, smooth, and affordable.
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
            </div>
            <div>
              <ImagePlaceholder
                label="Nigerian patient consulting with Indian cardiac specialist"
                prompt="A professional, warm photograph of a Nigerian man (50s, well-dressed) in a modern Indian hospital consultation room, seated across from a confident Indian cardiac specialist who is reviewing scans or test results on a monitor. The room is bright, modern, and professional. The mood conveys trust, expertise, and care. No text overlay."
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Most Requested Treatments by Nigerian Patients</h2>
            <p className="text-gray-600 leading-relaxed">
              Nigerian patients seek specialist care for a wide range of conditions. Our partner hospitals in India and Türkiye offer world-class treatment across all major disciplines.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTreatments.map(({ name, stat, desc }) => (
              <div key={name} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-0.5 rounded-full mb-3 inline-block">{stat}</span>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cost Comparison: Nigeria vs. India vs. Türkiye</h2>
            <p className="text-gray-600 leading-relaxed">
              Private hospital costs in Nigeria have risen significantly. For many procedures, all-inclusive treatment in India — including flights and hotel — costs less than Nigerian private hospital fees alone.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F7FA] border-b border-gray-100">
                  <th className="text-left px-5 py-4 font-semibold text-gray-700">Treatment</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">Nigeria (Private)</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">India</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">Türkiye</th>
                </tr>
              </thead>
              <tbody>
                {costComparisons.map((row, i) => (
                  <tr key={row.treatment} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFF]'}>
                    <td className="px-5 py-3.5 font-medium text-gray-900">{row.treatment}</td>
                    <td className="px-5 py-3.5 text-center text-gray-500">{row.nigeria}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700 font-medium">{row.india}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700">{row.turkey}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            Prices are approximate USD ranges as of 2024–2025. Indian hospital prices include surgery, hospital stay, and specialist fees. Nigerian prices sourced from leading Lagos and Abuja private hospitals. Sultan GHC provides personalized estimates after reviewing medical reports.
          </p>
        </div>
      </section>

      {/* ── Travel & Visa ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Travel & Visa Guide for Nigerian Patients</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Getting from Nigeria to India or Türkiye is straightforward. Sultan GHC guides you through every step — from obtaining your hospital invitation letter to landing at the airport.
              </p>
              <div className="space-y-5">
                {travelSteps.map(({ icon, step, desc }) => (
                  <div key={step} className="flex gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-1">{step}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ImagePlaceholder
                label="Nigerian patient at Indian airport or during smooth travel coordination"
                prompt="A clean, professional photograph showing a well-dressed Nigerian man at an international airport terminal (could be Lagos or Mumbai), looking confident and calm with a small carry-on bag. The terminal is modern and bright. The mood conveys that the journey is well-organised and stress-free. No text overlay."
                aspectRatio="4/3"
              />
              <div className="mt-5 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-sm font-semibold text-gray-900 mb-2">Useful Links</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <span>Indian High Commission, Abuja: <span className="font-medium">hciabuja.gov.in</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <span>Consulate General of India, Lagos: <span className="font-medium">cgilagos.gov.in</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={14} className="text-green-500 shrink-0" />
                    <Link href="/visa-guide/india" className="text-primary font-semibold hover:underline">Sultan GHC India Visa Guide →</Link>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Nigerian Patients Choose Sultan GHC</h2>
            <p className="text-gray-600 leading-relaxed">
              We understand the specific challenges Nigerian patients face when seeking treatment abroad — and we have built our service around solving them.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'No Agent Fees',                  desc: "Our coordination service costs Nigerian patients nothing. Sultan GHC is compensated by the hospital — not by you." },
              { title: 'Transparent, Fixed Prices',      desc: "We provide firm, all-inclusive cost estimates in USD before you travel. No surprises on arrival." },
              { title: 'English-Speaking Coordinators',  desc: "Our team is based in the U.S. but serves Nigerian patients via phone, WhatsApp, and video call in fluent English." },
              { title: 'Hospital Verification',          desc: "We only partner with JCI-accredited hospitals. We have visited, audited, and vetted every facility we recommend." },
              { title: 'Halal Food & Prayer Rooms',      desc: "All partner hospitals cater for Muslim patients with certified Halal meals and on-site prayer facilities." },
              { title: 'Free Case Evaluation',           desc: "Share your medical reports for a free review. We tell you honestly whether traveling for treatment is the right option for you." },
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
          <p className="text-gray-500 text-center mb-10">Common questions from Nigerian patients planning their medical journey.</p>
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
            <Link href="/patients/africa/kenya" className="text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">Kenya Patient Guide</Link>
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
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Medical Journey?</h2>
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
