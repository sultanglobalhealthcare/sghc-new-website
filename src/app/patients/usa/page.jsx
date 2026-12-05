import Link from 'next/link'
import {
  CheckCircle, ArrowRight, DollarSign, Shield, Globe, Heart,
  Clock, Users, Phone, Star, ChevronDown, Award, Stethoscope
} from 'lucide-react'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  title: 'U.S. Medical Tourism — Save 60-80% on Treatment | Sultan GHC',
  description:
    'Sultan GHC helps American patients access world-class treatment in India and Turkey at 60–80% less than U.S. prices. Free consultation, full concierge support.',
  alternates: { canonical: 'https://www.sultanghc.com/patients/usa' },
  openGraph: {
    title: 'U.S. Medical Tourism — Save 60-80% on Treatment | Sultan GHC',
    description:
      'Sultan GHC helps American patients access world-class treatment in India and Turkey at 60–80% less than U.S. prices. Free consultation, full concierge support.',
    url: 'https://www.sultanghc.com/patients/usa',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'U.S. Medical Tourism — Save 60-80% on Treatment | Sultan GHC',
    description:
      'Sultan GHC helps American patients access world-class treatment in India and Turkey at 60–80% less than U.S. prices.',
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
const costComparisons = [
  { treatment: 'Hip Replacement',         usa: '$40,000–$65,000', india: '$6,000–$9,000',  turkey: '$8,000–$12,000', savings: 'Up to 85%' },
  { treatment: 'Knee Replacement',         usa: '$35,000–$55,000', india: '$5,500–$8,500',  turkey: '$7,000–$11,000', savings: 'Up to 85%' },
  { treatment: 'Open Heart Surgery',       usa: '$80,000–$150,000',india: '$7,000–$12,000', turkey: '$12,000–$18,000',savings: 'Up to 92%' },
  { treatment: 'Spinal Fusion',            usa: '$50,000–$90,000', india: '$6,000–$10,000', turkey: '$9,000–$15,000', savings: 'Up to 88%' },
  { treatment: 'Cancer Treatment (Chemo)', usa: '$30,000–$100,000',india: '$6,000–$18,000', turkey: '$10,000–$25,000',savings: 'Up to 80%' },
  { treatment: 'IVF / Fertility',          usa: '$15,000–$25,000', india: '$3,000–$5,000',  turkey: '$4,000–$7,000',  savings: 'Up to 80%' },
  { treatment: 'Dental Implants (Full)',   usa: '$20,000–$40,000', india: '$4,000–$8,000',  turkey: '$5,000–$10,000', savings: 'Up to 80%' },
  { treatment: 'Bariatric Surgery',        usa: '$20,000–$35,000', india: '$5,000–$8,000',  turkey: '$7,000–$11,000', savings: 'Up to 75%' },
]

const whoWeHelp = [
  {
    icon: <DollarSign size={22} className="text-primary" />,
    title: 'Uninsured Americans',
    desc: 'Nearly 30 million Americans have no health insurance. We help you access the same quality surgery at a fraction of the out-of-pocket cost.',
  },
  {
    icon: <Shield size={22} className="text-primary" />,
    title: 'High Deductible Plans',
    desc: 'Even with insurance, deductibles of $5,000–$15,000 make surgery unaffordable. Medical tourism can be cheaper than your deductible alone.',
  },
  {
    icon: <Clock size={22} className="text-primary" />,
    title: 'Long Wait Times',
    desc: 'Some U.S. specialist appointments take 6–12 months. Our partner hospitals schedule consultations within days and surgeries within weeks.',
  },
  {
    icon: <Stethoscope size={22} className="text-primary" />,
    title: 'Second Opinion Seekers',
    desc: "Diagnosed with a complex condition and want confirmation from world-renowned specialists? We connect you with leading experts in India and Türkiye.",
  },
  {
    icon: <Heart size={22} className="text-primary" />,
    title: 'Chronic Condition Patients',
    desc: 'Managing a long-term condition that requires ongoing specialist care? Our hospitals offer comprehensive, continuity-of-care treatment plans.',
  },
  {
    icon: <Users size={22} className="text-primary" />,
    title: 'Employers & HR Teams',
    desc: 'U.S. companies save significantly on employee healthcare by partnering with Sultan GHC for planned surgical procedures abroad.',
  },
]

const trustPoints = [
  { label: 'JCI-Accredited Hospitals',    sub: 'Joint Commission International — the global gold standard for hospital quality' },
  { label: 'NABH & ISO Certifications',   sub: 'India\'s highest hospital accreditation standards, equivalent to U.S. DNV/TJC' },
  { label: 'U.S. & UK-Trained Surgeons',  sub: 'Many of our partner specialists completed fellowships at Harvard, Mayo Clinic, and NHS trusts' },
  { label: 'Full Medical Records Access', sub: 'Your records, reports, and imaging are shared with you at every stage' },
  { label: 'Malpractice Insurance',       sub: 'All partner hospitals carry comprehensive patient liability coverage' },
  { label: 'Post-Treatment Follow-Up',    sub: 'We coordinate with your U.S. physician for seamless handover when you return home' },
]

const faqs = [
  {
    q: 'Is medical treatment abroad safe for Americans?',
    a: "Yes — when done through a vetted concierge like Sultan GHC. Our partner hospitals hold JCI accreditation, the same international standard hospitals worldwide seek to match U.S. quality. Many of our surgeons trained at top U.S. and UK institutions and perform these procedures daily at high volumes. We only work with hospitals that meet strict safety and outcome benchmarks.",
  },
  {
    q: 'Will my U.S. health insurance cover treatment abroad?',
    a: "Most U.S. insurance plans do not cover elective procedures abroad, though some employer-sponsored plans and supplemental travel health policies do. Many of our patients pay out of pocket because the total cost abroad — including flights, hotel, and treatment — is still less than their U.S. deductible or uninsured rate. We provide itemized cost estimates upfront.",
  },
  {
    q: 'What happens if something goes wrong after I return home?',
    a: "Before discharge, our partner hospitals prepare a comprehensive medical report with all records, imaging, and post-operative instructions for your U.S. physician. Sultan GHC's patient care coordinators remain your point of contact for 90 days post-treatment and can facilitate teleconsultation with your treating surgeon if needed. Complications requiring urgent U.S. ER care are extremely rare, but we assist in coordinating care if they arise.",
  },
  {
    q: 'How do I know the hospitals are legitimate?',
    a: "All our partner hospitals hold JCI accreditation — issued by Joint Commission International, the same body that accredits U.S. hospitals. We additionally verify NABH (India) and ISO certifications, review outcome data, inspect facilities, and require transparency in surgeon credentials. You will receive full hospital profiles, surgeon CVs, and outcome statistics before you commit to anything.",
  },
  {
    q: 'What does Sultan GHC charge for its services?',
    a: "Sultan GHC does not charge patients a service fee. Our facilitation fee is paid by the hospital upon confirmation of your treatment — not by you. This is disclosed transparently. The hospital quotes you the same price whether you come through Sultan GHC or not, and our involvement adds the full concierge coordination at no extra cost to you.",
  },
  {
    q: 'How long will I need to stay abroad for treatment?',
    a: "Duration depends on the procedure. Many dental and elective procedures are completed in 5–10 days. Joint replacements typically require 10–14 days for surgery and initial recovery. Cardiac surgeries usually need 2–3 weeks. We provide a personalized timeline estimate during your free consultation. Many patients combine treatment with sightseeing, as India and Türkiye are exceptional travel destinations.",
  },
  {
    q: 'Can a family member accompany me?',
    a: "Absolutely. Sultan GHC coordinates accommodation, airport transfers, local transport, and an interpreter for you and one or more companions. We work with partner hotels near our hospitals that offer special rates and are experienced in hosting medical traveler families.",
  },
]

// ─── Page Component ───────────────────────────────────────────────────────────
export default function USAPatientsPage() {

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://www.sultanghc.com' },
      { '@type': 'ListItem', position: 2, name: 'Patients', item: 'https://www.sultanghc.com/patients' },
      { '@type': 'ListItem', position: 3, name: 'U.S. Patients', item: 'https://www.sultanghc.com/patients/usa' },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://www.sultanghc.com/patients/usa',
    url: 'https://www.sultanghc.com/patients/usa',
    name: 'U.S. Medical Tourism — Save 60-80% on Treatment | Sultan GHC',
    description: 'Sultan GHC helps American patients access world-class treatment in India and Turkey at 60–80% less than U.S. prices.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient', geographicArea: { '@type': 'Country', name: 'United States' } },
    publisher: { '@id': 'https://www.sultanghc.com/#organization' },
    author: { '@type': 'Person', '@id': 'https://www.sultanghc.com/#person-nasar-sultan', name: 'Dr. Nasar A. Sultan', honorificSuffix: 'MD' },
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
            <li className="text-gray-800 font-medium" aria-current="page">U.S. Patients</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="bg-white pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-blue-50 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Globe size={12} />
                For U.S. Patients
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
                World-Class Healthcare.<br />
                <span className="text-primary">Without the World-Class Bill.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                American patients pay the highest healthcare prices on earth — often 5 to 10 times more than the same procedure in India or Türkiye. Sultan GHC connects you with internationally accredited hospitals and U.S.-trained specialists so you can get the care you need, at a price that makes sense.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Request a Free Consultation
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-medium px-6 py-3.5 rounded-full hover:border-primary hover:text-primary transition-all"
                >
                  How It Works
                </Link>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">60–80%</p>
                  <p className="text-xs text-gray-500 mt-0.5">Average savings</p>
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
                label="Hero — American patient with Sultan GHC coordinator"
                prompt="A warm, professional photograph of an American patient couple (mid-50s, Caucasian) smiling and speaking with a friendly Indian medical coordinator in a bright, modern hospital reception area in India. The hospital should look world-class — clean, contemporary, with soft lighting. The tone is reassuring and hopeful. No text overlay."
                aspectRatio="4/3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── The American Healthcare Problem ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Reality of Healthcare in America</h2>
            <p className="text-gray-600 leading-relaxed">
              You are not alone. Millions of Americans face impossible healthcare costs every year — not because they made poor choices, but because the system is broken. Medical tourism is a proven, medically safe alternative.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: '1 in 4',    desc: 'Americans delayed or skipped necessary medical care due to cost in 2024' },
              { stat: '30M+',      desc: 'Americans are uninsured, with no coverage for planned procedures' },
              { stat: '$13,493',   desc: 'Average annual U.S. health insurance premium for a family (2024)' },
              { stat: '6–12 mo',   desc: 'Average wait time to see a specialist in many U.S. metro areas' },
            ].map(({ stat, desc }) => (
              <div key={stat} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                <p className="text-3xl font-bold text-primary mb-2">{stat}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Sources: Kaiser Family Foundation (KFF) Health Insurance Survey 2024; U.S. Census Bureau; AHRQ Medical Expenditure Panel Survey.
          </p>
        </div>
      </section>

      {/* ── Cost Comparison ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Much Can You Save?</h2>
            <p className="text-gray-600 leading-relaxed">
              These are real, all-inclusive treatment prices at our partner hospitals — covering surgery, hospital stay, specialist fees, and standard post-operative care. Travel and accommodation are additional but typically add only $2,000–$5,000.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F7FA] border-b border-gray-100">
                  <th className="text-left px-5 py-4 font-semibold text-gray-700">Treatment</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">U.S.A.</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">India</th>
                  <th className="text-center px-5 py-4 font-semibold text-gray-700">Türkiye</th>
                  <th className="text-center px-5 py-4 font-semibold text-primary">Savings</th>
                </tr>
              </thead>
              <tbody>
                {costComparisons.map((row, i) => (
                  <tr key={row.treatment} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFF]'}>
                    <td className="px-5 py-3.5 font-medium text-gray-900">{row.treatment}</td>
                    <td className="px-5 py-3.5 text-center text-gray-500">{row.usa}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700">{row.india}</td>
                    <td className="px-5 py-3.5 text-center text-gray-700">{row.turkey}</td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="bg-green-100 text-green-700 font-semibold text-xs px-2.5 py-1 rounded-full">{row.savings}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            Prices are approximate ranges in USD as of 2024–2025. Final costs depend on diagnostic findings and individual treatment plans. Sultan GHC provides a personalized cost estimate after reviewing your medical reports.
          </p>
          <div className="text-center mt-8">
            <Link
              href="/enquiry"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              Get My Personalized Cost Estimate
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Who We Help ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who Sultan GHC Helps</h2>
            <p className="text-gray-600 leading-relaxed">
              We serve American patients in every situation where the U.S. healthcare system has let them down.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoWeHelp.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hospital Quality Image ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ImagePlaceholder
                label="JCI-accredited hospital in India — modern surgical suite"
                prompt="A wide-angle photograph of a state-of-the-art, modern hospital operating room or intensive care unit in India. Clean white and blue tones, advanced medical equipment, professional lighting. The image should convey world-class quality, comparable to top U.S. hospitals. No people in the frame. Photorealistic, editorial style."
                aspectRatio="4/3"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The Same Standards You Expect at Home</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our partner hospitals are not "medical tourism destinations" — they are world-class institutions that treat local patients, international patients, and medical emergencies every day. Many rank among the top hospitals in Asia and are trusted by governments and multinational companies worldwide.
              </p>
              <div className="space-y-4">
                {trustPoints.map(({ label, sub }) => (
                  <div key={label} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{label}</p>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/hospitals/india" className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1">
                  Explore Our Partner Hospitals <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How Sultan GHC Works for You ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Journey, Fully Managed</h2>
            <p className="text-gray-600 leading-relaxed">
              Sultan GHC coordinates every step of your medical journey — from your first question to your safe return home. You focus on recovery. We handle everything else.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Free Case Evaluation',          desc: "Share your diagnosis, reports, and questions. A patient care coordinator reviews your case within 24 hours." },
              { step: '02', title: 'Hospital & Doctor Matching',     desc: "We match you with the hospital and surgeon best suited to your condition, budget, and preferences." },
              { step: '03', title: 'Treatment Plan & Cost Estimate', desc: "You receive a detailed treatment plan with an all-inclusive cost breakdown — no hidden fees, ever." },
              { step: '04', title: 'Travel Coordination',            desc: "We arrange your medical visa, airport transfer, accommodation near the hospital, and interpreter if needed." },
              { step: '05', title: 'In-Hospital Coordination',       desc: "A Sultan GHC representative is available throughout your hospital stay to assist with communication and logistics." },
              { step: '06', title: 'Post-Treatment Follow-Up',       desc: "We coordinate your discharge summary, medical records, and ongoing follow-up with your U.S. physician." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-4">
                <span className="text-2xl font-bold text-primary/20 shrink-0 w-10">{step}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/how-it-works" className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1">
              View the Full Process <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Consultation Image ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Start with a Free, No-Obligation Consultation</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                You don't need to commit to anything to speak with us. Our patient care coordinators are available by phone, WhatsApp, and video call to answer your questions, review your medical situation, and help you understand whether medical tourism is the right choice for you.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                There is no pressure, no sales pitch, and no obligation. We know this is a significant decision — and we believe you deserve honest, transparent guidance before you make it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Schedule My Free Consultation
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
                label="Video consultation — American patient speaking with Sultan GHC coordinator"
                prompt="A realistic photograph of an American woman (40s, professional) sitting at a home desk, smiling during a video call on her laptop. The screen (not visible to camera) shows a medical professional. Warm home office lighting. The tone conveys trust, ease, and human connection. Clean, modern style without clutter."
                aspectRatio="4/3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials Teaser ── */}
      <section className="bg-primary py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1,2,3,4,5].map((i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
            <span className="text-white/80 text-sm ml-2">4.9 / 5 from verified patients</span>
          </div>
          <blockquote className="text-white text-xl font-medium italic max-w-2xl mx-auto mb-6 leading-relaxed">
            "My knee replacement in India cost $7,200 — including flights and hotel. My U.S. surgeon quoted $52,000. The hospital was immaculate, the surgeon was incredible, and Sultan GHC was with me every step of the way."
          </blockquote>
          <p className="text-white/70 text-sm mb-8">— Michael R., Texas · Bilateral Knee Replacement · Apollo Hospitals, Chennai</p>
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-full hover:bg-blue-50 transition-colors"
          >
            Read More Patient Stories <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-center mb-10">Honest answers to the questions U.S. patients ask most.</p>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border border-gray-100 rounded-2xl bg-[#FAFBFF] overflow-hidden">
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
          <div className="text-center mt-10">
            <Link href="/faq" className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1">
              View All FAQs <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <Award size={36} className="text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Explore Your Options?</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Share your medical reports with us and receive a personalized treatment plan, hospital recommendation, and cost estimate — completely free, with no commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              Request My Free Consultation
              <ArrowRight size={16} />
            </Link>
            <a
              href="tel:+16107870713"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 font-medium px-8 py-4 rounded-full hover:border-primary hover:text-primary transition-all"
            >
              <Phone size={16} />
              Call +1-610-787-0713
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
