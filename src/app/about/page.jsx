import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Heart,
  Shield,
  Globe2,
  Users,
  MessageCircle,
  HeartHandshake,
  Lightbulb,
  Star,
  ImageIcon,
  Award,
  ExternalLink,
  ChevronDown,
  BadgeCheck,
} from 'lucide-react'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata = {
  title: 'About Sultan GHC | U.S.-Based Global Healthcare Concierge | India & Türkiye',
  description:
    'Sultan Global Health Care (Sultan GHC) is a U.S.-based medical tourism and healthcare concierge company connecting American patients with internationally accredited hospitals in India and Türkiye. Learn about our mission, story, and the team behind your care.',
  openGraph: {
    title: 'About Sultan GHC — U.S.-Based Global Healthcare Concierge',
    description:
      'Sultan GHC connects American patients with world-class, internationally accredited hospitals in India and Türkiye — making quality healthcare accessible, transparent, and affordable.',
    url: 'https://www.sultanghc.com/about',
    siteName: 'Sultan Global Health Care',
    type: 'website',
    images: [{ url: 'https://www.sultanghc.com/api/og?title=About+Sultan+GHC&desc=U.S.-based+medical+tourism+concierge+connecting+American+patients+with+JCI-accredited+hospitals+in+India+%26+Türkiye&cat=About+Us', width: 1200, height: 630, alt: 'About Sultan Global Health Care' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Sultan GHC | U.S.-Based Global Healthcare Concierge',
    description: 'Connecting American patients with world-class hospitals in India and Türkiye since day one.',
  },
  alternates: { canonical: 'https://www.sultanghc.com/about' },
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────────

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://www.sultanghc.com' },
    { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.sultanghc.com/about' },
  ],
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Sultan Global Health Care',
  alternateName: 'Sultan GHC',
  url: 'https://www.sultanghc.com',
  logo: 'https://www.sultanghc.com/sghc-new-logo.png',
  description:
    'Sultan GHC is a U.S.-based medical tourism and global healthcare concierge company connecting American patients with internationally accredited hospitals and specialist doctors in India and Türkiye.',
  foundingDate: '2020',
  foundingLocation: { '@type': 'Place', name: 'United States' },
  areaServed: 'United States',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-610-787-0713',
    contactType: 'Patient Services',
    email: 'info@sultanghc.com',
    availableLanguage: 'English',
  },
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://www.sultanghc.com/about',
  url: 'https://www.sultanghc.com/about',
  name: 'About Sultan GHC — U.S.-Based Global Healthcare Concierge',
  description: 'Learn about Sultan GHC, our founder Dr. Nasar A. Sultan MD, our mission, our hospital accreditation standards, and how we are compensated.',
  datePublished: '2024-03-01',
  dateModified: '2026-10-18',
  author: {
    '@type': 'Person',
    '@id': 'https://www.sultanghc.com/#person-nasar-sultan',
    name: 'Dr. Nasar A. Sultan',
    honorificSuffix: 'MD',
  },
  publisher: { '@id': 'https://www.sultanghc.com/#organization' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Sultan GHC a hospital or a healthcare provider?',
      acceptedAnswer: { '@type': 'Answer', text: 'No. Sultan GHC is a healthcare facilitation and concierge company. We are not a hospital, clinic, or medical provider. We coordinate and manage your medical journey — from evaluating your case and identifying the right specialist to arranging travel, accommodation, and post-treatment follow-up. All medical decisions are made by the licensed physicians at our partner hospitals.' },
    },
    {
      '@type': 'Question',
      name: 'Is Sultan GHC based in the United States?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Sultan GHC is a United States-based company operating from Pennsylvania. Our founder Dr. Nasar A. Sultan, MD is U.S.-based, and we are reachable by U.S. phone number (+1-610-787-0713), WhatsApp, and email.' },
    },
    {
      '@type': 'Question',
      name: 'How does Sultan GHC select which hospitals to recommend?',
      acceptedAnswer: { '@type': 'Answer', text: 'Our hospital partners are selected based on active JCI accreditation, a documented track record with international patients, and demonstrated competency in the specific treatment category. You can verify any hospital\'s JCI accreditation independently via the JCI Gold Seal directory at jointcommissioninternational.org.' },
    },
    {
      '@type': 'Question',
      name: 'What does it cost to work with Sultan GHC?',
      acceptedAnswer: { '@type': 'Answer', text: 'There is no fee for your initial consultation, medical case evaluation, or cost estimate. Sultan GHC receives a facilitation fee from partner hospitals upon confirmed treatment — factored into the quote we share with you and not an additional charge to the patient. You are under no obligation to proceed at any stage.' },
    },
    {
      '@type': 'Question',
      name: 'What happens if something goes wrong during my treatment abroad?',
      acceptedAnswer: { '@type': 'Answer', text: 'Your dedicated Case Manager remains available throughout your treatment. Our partner hospitals have established protocols for complications, and Sultan GHC coordinates any necessary escalation. Post-treatment, we facilitate follow-up care coordination with physicians near your home in the United States.' },
    },
  ],
}

// ─── Image Placeholder ────────────────────────────────────────────────────────

function ImagePlaceholder({ filename, width, height, label, aiPrompt, aspectRatio, className = '' }) {
  return (
    <div
      className={`relative bg-gradient-to-br from-blue-50 to-slate-100 border-2 border-dashed border-blue-200 rounded-2xl flex flex-col items-start justify-start gap-2 text-left p-5 overflow-hidden ${className}`}
      style={{ aspectRatio: aspectRatio || `${width}/${height}` }}
      aria-label={label}
      role="img"
    >
      <div className="flex items-center gap-2 w-full shrink-0">
        <ImageIcon size={16} className="text-blue-400 shrink-0" />
        <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Image Placeholder</span>
      </div>
      <div className="bg-white/70 rounded-lg px-3 py-1.5 w-full shrink-0">
        <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">SEO Filename</p>
        <p className="text-[10px] font-bold text-blue-600 break-all leading-snug">📁 {filename}</p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider">Size:</span>
        <span className="text-[10px] font-bold text-gray-600">{width} × {height} px</span>
      </div>
      <p className="text-[10px] font-semibold text-blue-500 leading-snug shrink-0">{label}</p>
      <div className="bg-amber-50/80 border border-amber-200 rounded-lg px-3 py-2 w-full overflow-y-auto flex-1">
        <p className="text-[9px] font-bold text-amber-600 uppercase tracking-wider mb-1">AI Image Prompt</p>
        <p className="text-[9px] text-gray-600 leading-relaxed">{aiPrompt}</p>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero ── */}
      <section className="bg-[#EEF4FF] border-b border-[#d9e6ff]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-gray-400">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight size={12} />
              <span className="text-primary font-medium">About Us</span>
            </nav>
            <time dateTime="2026-10-18" className="text-[11px] text-gray-400 flex items-center gap-1.5">
              <Shield size={11} className="text-primary" aria-hidden="true" />
              Last updated: October 2026
            </time>
          </div>

          <div className="flex flex-col lg:flex-row gap-14 items-center">
            <div className="flex-1">
              <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
                Who We Are
              </span>
              <h1 className="text-3xl sm:text-5xl font-semibold text-gray-900 leading-tight mb-5">
                We Are Not a Hospital.<br />
                <span className="text-primary">We Are Your Advocate.</span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-6 max-w-xl">
                Sultan Global Health Care is a United States-based medical tourism and global healthcare
                concierge company. We help American patients access world-class, internationally accredited
                medical care in India and Türkiye — at transparent, affordable costs.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8 max-w-xl">
                We are not a hospital. We are not a clinic. We do not provide medical treatment.
                We are your trusted healthcare facilitator — coordinating every step of your
                international medical journey so you can focus entirely on getting better.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Start Your Journey
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/our-team"
                  className="inline-flex items-center gap-2 border border-gray-200 bg-white text-gray-600 text-sm font-medium px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-all"
                >
                  <Users size={16} />
                  Meet Our Team
                </Link>
              </div>
            </div>

            <div className="flex-1 w-full max-w-lg">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] relative">
                <Image
                  src="/about-sultan-ghc-healthcare-concierge-team-usa-india-turkey.png"
                  alt="Sultan GHC team — U.S.-based global healthcare concierge"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '19',      label: 'Medical specialties in our network',    icon: Star },
              { value: '2',       label: 'Destinations — India and Türkiye',       icon: Globe2 },
              { value: '60–90%',  label: 'Average cost savings vs. U.S. prices', icon: Heart },
              { value: '24 hrs',  label: 'Free first medical opinion turnaround', icon: Shield },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500 leading-snug mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="flex flex-col lg:flex-row gap-14 items-center">
          <div className="flex-1 w-full max-w-lg">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] relative">
              <Image
                src="/sultan-ghc-story-mission-global-healthcare-access-usa-patients.png"
                alt="Sultan GHC mission — making global healthcare accessible for American patients"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="flex-1">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              Our Story
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-5 leading-snug">
              Born from a Simple Belief: Quality Healthcare Should Not Depend on Your Zip Code or Your Insurance Plan.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Sultan GHC was founded by Dr. Nasar A. Sultan, MD, with a clear and personal conviction:
              that millions of Americans deserve access to world-class medical care — not just those
              with premium insurance or the means to afford $80,000 heart surgery.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Having witnessed firsthand the extraordinary quality of internationally accredited hospitals
              in India and Türkiye — and the devastating financial burden that U.S. healthcare places on
              uninsured and underinsured families — Dr. Sultan set out to build a bridge.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Sultan GHC was created to be that bridge. A trusted, transparent, U.S.-based concierge
              that holds your hand through every step — from your first medical opinion to your safe
              return home — while ensuring you receive care that meets international accreditation standards.
            </p>
            <Link
              href="/our-team"
              className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
            >
              Meet Dr. Sultan and our full team →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Meet Our Founder ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          <div className="flex flex-col lg:flex-row gap-14 items-start">
            <div className="flex-shrink-0 w-full lg:w-72">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4] relative">
                <Image
                  src="/team/Dr Nasar.png"
                  alt="Dr. Nasar A. Sultan, MD — Founder and Medical Director of Sultan GHC"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 288px"
                />
              </div>
              <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">Credentials</p>
                <p className="text-sm font-bold text-gray-900 mb-0.5">Dr. Nasar A. Sultan, MD</p>
                <p className="text-xs text-gray-500 mb-3">Founder & Medical Director</p>
                <div className="space-y-1.5">
                  {[
                    'Medical Doctor (MD)',
                    'U.S.-based physician',
                    'Healthcare facilitator & patient advocate',
                    'International patient care specialist',
                    'Founded Sultan GHC in 2020',
                  ].map((c) => (
                    <div key={c} className="flex items-start gap-2">
                      <BadgeCheck size={12} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-600">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
                Meet Our Founder
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-5 leading-snug">
                Dr. Nasar A. Sultan, MD — The Physician Who Built a Bridge
              </h2>

              <p className="text-gray-500 leading-relaxed mb-4">
                Sultan GHC was founded by Dr. Nasar A. Sultan, an American physician who spent years
                witnessing what the U.S. healthcare system does to patients who fall outside its
                safety net — the uninsured facing six-figure surgical bills, the underinsured rationing
                medication, the insured waiting months for procedures they need urgently.
              </p>
              <p className="text-gray-500 leading-relaxed mb-4">
                Dr. Sultan also had a broader perspective. Through years of research and direct engagement
                with internationally accredited hospitals in India and Türkiye, he recognized that
                the quality gap most Americans assume exists between U.S. and international care is, in
                many specialties, a myth. The hospitals he identified are staffed by surgeons
                fellowship-trained in the United States, the United Kingdom, and Germany — operating
                in facilities holding Joint Commission International (JCI) accreditation, the same
                gold standard applied to leading U.S. hospitals.
              </p>
              <p className="text-gray-500 leading-relaxed mb-4">
                The gap that does exist is in price. A cardiac bypass that costs $80,000–$150,000 in
                the United States costs $6,000–$12,000 at a JCI-accredited hospital in India — with
                the same surgical outcomes, the same implant brands, and a dedicated case manager
                handling every detail of the patient journey. Dr. Sultan built Sultan GHC to close
                that gap for American patients.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Since founding Sultan GHC in 2020, Dr. Sultan has established relationships with
                leading hospitals across India and Türkiye, built a team of experienced patient care
                coordinators, and developed a systematic approach to matching each patient with
                the right specialist for their specific condition — not just the nearest available bed.
                His philosophy is simple: every patient deserves the same standard of care, regardless
                of their insurance status or financial situation.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Medical qualification', value: 'Doctor of Medicine (MD)' },
                  { label: 'Role', value: 'Founder & Medical Director' },
                  { label: 'Company founded', value: '2020' },
                  { label: 'Based in', value: 'Pennsylvania, United States' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-white rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/our-team"
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
              >
                View Dr. Sultan's full profile and our clinical team →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              Mission & Vision
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4">
              What Drives Everything We Do
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <Heart size={22} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed text-base">
                To make world-class healthcare more accessible, transparent, and affordable for
                patients in the United States — by connecting them with internationally accredited
                hospitals and specialist doctors in India and Türkiye through a trusted, end-to-end
                concierge service.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <Lightbulb size={22} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed text-base">
                To become the most trusted global healthcare concierge brand connecting U.S. patients
                with internationally recognized hospitals in India and Türkiye — known for our
                compassion, transparency, and the life-changing outcomes we help facilitate for
                every patient who trusts us with their care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Do ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
            What We Do
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4">
            Sultan GHC Manages Your Complete Medical Journey
          </h2>
          <p className="text-gray-500 leading-relaxed">
            From your first inquiry to your follow-up care back home — we coordinate every detail
            so you never have to navigate a foreign healthcare system alone.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: '🩺', title: 'Medical Case Evaluation',     desc: 'Review of your diagnosis, imaging, and reports by our clinical team — and matching to the right specialist.' },
            { icon: '🏥', title: 'Hospital & Doctor Selection', desc: 'We shortlist JCI-accredited hospitals and fellowship-trained specialists based on your specific condition.' },
            { icon: '💰', title: 'Treatment Cost Estimation',   desc: 'A transparent, itemised cost estimate before you commit — surgical fees, stay, and post-op care included.' },
            { icon: '✈️', title: 'Travel Coordination',         desc: 'Flights, visa guidance, airport transfers, hotel, and local transport — all arranged by your Case Manager.' },
            { icon: '🏨', title: 'Accommodation Assistance',    desc: 'We help arrange comfortable accommodation near the hospital for patients and accompanying family members.' },
            { icon: '🗣️', title: 'Interpreter & Language Support', desc: 'English-speaking coordinators and interpreters at all partner hospitals throughout your stay.' },
            { icon: '📋', title: 'Medical Records Management',  desc: 'We compile, translate, and transmit your records to your treating hospital in the correct format.' },
            { icon: '🔄', title: 'Post-Treatment Follow-Up',    desc: 'Remote check-ins, follow-up coordination, and continuity of care with providers near your home in the U.S.' },
            { icon: '🤝', title: 'Patient Advocacy',            desc: 'A dedicated Case Manager who is your single point of contact — before, during, and after treatment.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-[#EEF4FF] rounded-2xl p-6 border border-blue-100 hover:shadow-md transition-shadow">
              <span className="text-2xl mb-4 block">{icon}</span>
              <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/international-patient-services"
            className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
          >
            View our full International Patient Services →
          </Link>
        </div>
      </section>

      {/* ── Accreditation Standards ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          <div className="flex flex-col lg:flex-row gap-14 items-start">
            <div className="flex-1">
              <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
                Hospital Standards
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-5 leading-snug">
                We Only Work With JCI-Accredited Hospitals — And Here Is What That Means for You
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Joint Commission International (JCI) is the world's leading healthcare accreditation
                body — the same organization that accredits hundreds of top hospitals in the United States.
                JCI accreditation requires hospitals to meet over 1,200 measurable standards across
                patient safety, infection control, medication management, clinical outcomes, and staff
                qualifications. It is renewed every three years through on-site inspection.
              </p>
              <p className="text-gray-500 leading-relaxed mb-4">
                Every hospital Sultan GHC recommends holds active JCI accreditation or the equivalent
                national standard (NABH in India, Ministry of Health accreditation in Türkiye).
                We do not recommend hospitals based on commercial relationships alone — a hospital's
                accreditation status and patient outcome data are the first things we verify.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                You can independently verify any hospital's JCI accreditation status through the
                JCI's public Gold Seal directory at any time. We encourage you to do so.
              </p>
              <a
                href="https://www.jointcommissioninternational.org/who-we-are/jci-accredited-organizations/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
              >
                Verify JCI accreditation at JCI.org
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="flex-shrink-0 w-full lg:w-80">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Award size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Minimum Standard</p>
                    <p className="text-sm font-bold text-gray-900">JCI Accreditation</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    '1,200+ measurable patient safety standards',
                    'On-site inspection every 3 years',
                    'Same accreditation body as leading U.S. hospitals',
                    'Covers infection control, clinical outcomes & staff credentials',
                    'Publicly verifiable via JCI Gold Seal directory',
                    'All Sultan GHC partner hospitals verified active',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          <div className="text-center mb-14">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              Our Values
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white mb-4">
              The Principles Behind Every Decision We Make
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-xl mx-auto">
              Our values are not a mission statement on a wall. They guide every interaction,
              every hospital recommendation, and every patient conversation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HeartHandshake, title: 'Compassion',     desc: 'We treat every patient the way we would want a family member treated — with empathy, patience, and genuine care.' },
              { icon: Shield,         title: 'Trust',          desc: 'We recommend only hospitals and doctors we trust completely. Our reputation is built on honest, unbiased guidance.' },
              { icon: Globe2,         title: 'Transparency',   desc: 'No hidden costs, no vague promises. Every cost estimate, every recommendation comes with full clarity and no obligation.' },
              { icon: Star,           title: 'Excellence',     desc: 'JCI accreditation is our minimum standard. We continuously evaluate our partner hospitals against international benchmarks.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-primary" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Destinations ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
            Our Destinations
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4">
            Two of the World's Leading Medical Tourism Destinations
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We partner exclusively with JCI-accredited hospitals in India and Türkiye —
            two countries globally recognized for exceptional healthcare quality and value.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {[
            {
              flag: 'in',
              country: 'India',
              href: '/destinations/india',
              headline: 'World-Class Healthcare at Unmatched Value',
              desc: "India is one of the world's top medical tourism destinations, attracting hundreds of thousands of international patients every year. With JCI-accredited hospitals in Delhi, Mumbai, Chennai, Bengaluru, and Hyderabad — and specialists trained in the U.S., UK, and Germany — India delivers exceptional care at 70–90% lower than U.S. costs.",
              highlights: ['300,000+ international patients annually', 'JCI-accredited hospitals in 6+ major cities', '60–90% cost savings vs. U.S. prices', 'Specialists trained in the U.S., UK & Germany'],
            },
            {
              flag: 'tr',
              country: 'Türkiye',
              href: '/destinations/turkey',
              headline: "Europe's Leading Medical Tourism Hub",
              desc: "Türkiye receives more medical tourists than any other country in Europe. Istanbul, Ankara, and Antalya are home to internationally accredited hospitals operating to European Union standards — with specialists holding fellowships from Germany, France, and the UK. Direct flights from the U.S. East Coast make Türkiye remarkably accessible.",
              highlights: ['150,000+ international patients annually', 'JCI-accredited hospitals in Istanbul & beyond', 'European-standard care and facilities', '10–11 hour direct flight from U.S. East Coast'],
            },
          ].map(({ flag, country, href, headline, desc, highlights }) => (
            <div key={country} className="bg-[#EEF4FF] rounded-2xl p-8 border border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <img src={`https://flagcdn.com/40x30/${flag}.png`} width={40} height={30} alt={country} className="rounded shadow-sm" />
                <div>
                  <p className="text-xs font-semibold text-primary uppercase tracking-widest">Destination</p>
                  <h3 className="text-xl font-bold text-gray-900">{country}</h3>
                </div>
              </div>
              <p className="text-sm font-semibold text-gray-700 mb-2">{headline}</p>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{desc}</p>
              <div className="space-y-2 mb-6">
                {highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 size={13} className="text-primary shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
              <Link
                href={href}
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
              >
                Explore {country} as a destination →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team CTA ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-3">
                Our Team
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">
                Meet the Specialists Behind Sultan GHC
              </h2>
              <p className="text-gray-500 leading-relaxed max-w-xl">
                Our network includes fellowship-trained physicians and surgeons across 19 specialties —
                led by our Founder and Medical Director, Dr. Nasar A. Sultan, MD.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/our-team"
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                <Users size={16} />
                Meet Our Team
              </Link>
              <Link
                href="/why-sultan-ghc"
                className="inline-flex items-center gap-2 border border-gray-200 bg-white text-gray-600 text-sm font-medium px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-all"
              >
                Why Choose Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Transparency & Compensation Disclosure ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="max-w-3xl">
          <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
            Transparency
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-6 leading-snug">
            How Sultan GHC Is Compensated — and Why It Does Not Affect Our Advice
          </h2>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <Shield size={18} className="text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Financial Disclosure</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Sultan GHC receives a facilitation fee from its hospital partners upon confirmation
                  of a patient's treatment. This fee is paid by the hospital — not by the patient —
                  and is included within the cost estimate we provide. It does not increase your
                  out-of-pocket costs and does not create an obligation for you to proceed.
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-500 leading-relaxed mb-4">
            Medical tourism facilitators in the United States are not regulated as fiduciaries,
            and many operate without disclosing their commercial relationships with hospitals.
            We believe you have the right to know exactly how we are compensated before you
            share your medical records or make any decisions.
          </p>
          <p className="text-gray-500 leading-relaxed mb-4">
            Our hospital recommendations are based on a hospital's accreditation status, its track
            record with the specific procedure you need, the qualifications and experience of the
            treating specialist, and the quality of its international patient services — not on
            which hospital offers the highest referral fee. We actively work with multiple partner
            hospitals across India and Türkiye and will recommend the one best suited to your case.
          </p>
          <p className="text-gray-500 leading-relaxed">
            There is no charge for your initial case evaluation, the second medical opinion we
            facilitate, or the cost estimate we prepare. If you decide not to proceed, we do not
            charge you anything, and there is no commitment required at any stage.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#F5F7FA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block text-[11px] font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full mb-4">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-10 leading-snug">
              Questions About Sultan GHC
            </h2>

            <div className="space-y-5">
              {[
                {
                  q: 'Is Sultan GHC a hospital or a healthcare provider?',
                  a: 'No. Sultan GHC is a healthcare facilitation and concierge company. We are not a hospital, clinic, or medical provider. We do not diagnose, treat, or provide medical care. We coordinate and manage your medical journey — from evaluating your case and identifying the right specialist to arranging travel, accommodation, and post-treatment follow-up. All medical decisions are made by the licensed physicians at our partner hospitals.',
                },
                {
                  q: 'Is Sultan GHC based in the United States?',
                  a: 'Yes. Sultan GHC is a United States-based company. We operate from Pennsylvania and are reachable by U.S. phone number (+1-610-787-0713), WhatsApp, and email. Dr. Nasar A. Sultan, our Founder and Medical Director, is U.S.-based, which means you have a U.S. point of contact throughout your entire journey.',
                },
                {
                  q: 'How does Sultan GHC select which hospitals to recommend?',
                  a: 'Our hospital partners are selected based on three non-negotiable criteria: active JCI accreditation (or equivalent national standard), a documented track record with international patients, and demonstrated competency in the specific treatment category the patient needs. We do not recommend hospitals solely based on commercial arrangements. You can verify any hospital\'s JCI accreditation independently via the JCI Gold Seal directory at jointcommissioninternational.org.',
                },
                {
                  q: 'What does it cost to work with Sultan GHC?',
                  a: 'There is no fee for your initial consultation, the medical case evaluation, or the cost estimate we prepare. Sultan GHC receives a facilitation fee from partner hospitals upon confirmed treatment — this is factored into the quote we share with you and does not increase your costs. You are under no obligation to proceed at any stage.',
                },
                {
                  q: 'What happens if something goes wrong during my treatment abroad?',
                  a: 'Your dedicated Case Manager remains available throughout your treatment — before, during, and after the procedure. Our partner hospitals have established protocols for medical complications, and Sultan GHC coordinates any necessary escalation. Post-treatment, we facilitate follow-up care coordination with physicians near your home in the United States. We do not abandon patients after treatment; ongoing support is a core part of what we provide.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="bg-white rounded-2xl border border-gray-200 p-6">
                  <p className="text-base font-semibold text-gray-900 mb-3">{q}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
              >
                View all frequently asked questions →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#EEF4FF] border-t border-[#d9e6ff]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 text-center">
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 mb-4 leading-tight">
            Ready to Take the First Step?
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
              Get My Free First Medical Opinion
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
