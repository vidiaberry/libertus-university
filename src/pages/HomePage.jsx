import { useEffect, useRef, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import logoImage from '../assets/Logo.png'
import heroImage from '../assets/photoStudents.jpg'
import FeatureCard from '../components/FeatureCard'
import {
  heroContent,
  aboutSections,
  companyValues,
  logoStory,
  services,
  founders,
  portfolioHighlights,
  contactInfo,
} from '../data/siteData'

const heroHighlightIcons = [
  (
    <path
      d="M5 5.75A2.75 2.75 0 0 1 7.75 3H19v15.5H8.25A3.25 3.25 0 0 0 5 21.75v-16Zm0 0v13.5M8 7h7M8 10h5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  (
    <path
      d="M16 7.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6.5 20a5.5 5.5 0 0 1 11 0M18 10.5a2.5 2.5 0 0 1 0 5M20.5 20a4.5 4.5 0 0 0-2.5-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  (
    <path
      d="M5 19.5h14M7 16l8.75-8.75a2.12 2.12 0 0 1 3 3L10 19H7v-3Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  (
    <path
      d="M12 21a9 9 0 1 0-9-9M12 17a5 5 0 1 0-5-5M12 13a1 1 0 1 0-1-1M15 9l4-4M19 5v4M19 5h-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
]

function AnimatedGlassCard({ children, animation = 'up', delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const element = cardRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.18 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const hiddenClasses = {
    up: 'translate-y-6 opacity-0',
    left: '-translate-x-10 opacity-0',
    right: 'translate-x-10 opacity-0',
    fade: 'opacity-0',
  }

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform rounded-[1.5rem] border border-brand-gold/25 bg-white/[0.07] shadow-soft backdrop-blur-xl transition duration-700 ease-out ${
        isVisible ? 'translate-x-0 translate-y-0 opacity-100' : hiddenClasses[animation]
      } ${className}`}
    >
      {children}
    </div>
  )
}

function ValueTitle({ title }) {
  return (
    <>
      <span className="text-lg text-brand-gold">{title.charAt(0)}</span>
      {title.slice(1)}
    </>
  )
}

function HomePage() {
  return (
    <div id="top" className="overflow-hidden">
      <section className="relative flex min-h-[60vh] items-center overflow-hidden text-white lg:min-h-[75vh]">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#071A2F]/60" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#0f172a]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div className="relative z-10 max-w-2xl space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                {heroContent.eyebrow}
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-200">{heroContent.lead}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#services" className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft hover:bg-amber-400">
                Explore services
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-brand-gold/30 bg-slate-950/60 px-6 py-3 text-sm font-semibold text-white shadow-soft hover:border-brand-gold/50 hover:text-brand-gold">
                Contact us
              </a>
            </div>
          </div>

          <div className="relative z-10 grid gap-4 rounded-[2rem] border border-brand-gold/35 bg-slate-950/30 p-4 shadow-soft backdrop-blur-xl">
            {heroContent.highlights.map((item, index) => (
              <div key={item} className="rounded-[1.5rem] border border-brand-gold/35 bg-white/[0.08] p-5 text-left shadow-soft backdrop-blur-xl transition duration-300 lg:hover:-translate-y-1 lg:hover:border-brand-gold/60 lg:hover:bg-white/[0.11]">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-gold/35 bg-brand-gold/10 text-brand-gold">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="h-4 w-4"
                    >
                      {heroHighlightIcons[index % heroHighlightIcons.length]}
                    </svg>
                  </span>
                  <p className="text-lg font-semibold text-white">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader
            title="About Us"
            description="Vidia hadir sebagai mitra pendidikan, pelatihan, coaching, dan penerbitan yang mengutamakan kualitas, aplikasi, serta nilai tambah bagi seluruh stakeholder."
          />
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            {aboutSections.map((item, index) => (
              <AnimatedGlassCard key={item.title} animation="up" delay={index * 100} className="p-6">
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.body}</p>
              </AnimatedGlassCard>
            ))}
          </div>
          <div className="space-y-6">
            <AnimatedGlassCard animation="up" delay={200} className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Nilai Perusahaan</p>
              <div className="mt-6 space-y-4">
                {companyValues.map((value) => (
                  <div key={value.title}>
                    <p className="font-semibold text-white"><ValueTitle title={value.title} /></p>
                    <p className="mt-1 text-sm text-slate-300">{value.body}</p>
                  </div>
                ))}
              </div>
            </AnimatedGlassCard>
            <div className="lg:flex lg:justify-center">
              <AnimatedGlassCard animation="up" delay={300} className="p-6">
                <div className="flex justify-center">
                  <img src={logoImage} alt="Logo Perusahaan" className="h-24 w-auto" />
                </div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Logo Perusahaan</p>
                <p className="mt-4 text-slate-300">{logoStory}</p>
              </AnimatedGlassCard>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              title="Services"
              description="Kami menyediakan layanan pendidikan, pelatihan, penerbitan, dan kolaborasi yang terarah, profesional, dan aplikatif sesuai kebutuhan stakeholder."
            />
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => (
              <FeatureCard
                key={service.title}
                title={service.title}
                animation={index % 2 === 0 ? 'from-right' : 'from-left'}
                delay={index * 100}
                iconIndex={index}
              >
                {service.body}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section id="meet-us" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader
            title="Meet Us"
            description="Tokoh pendiri Vidia memiliki pengalaman luas di bidang edukasi, hukum, pelatihan, dan pengembangan sumber daya manusia."
          />
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {founders.map((founder, index) => (
            <AnimatedGlassCard
              key={founder.name}
              animation={index % 2 === 0 ? 'left' : 'right'}
              delay={index * 120}
              className="p-6"
            >
              <div className="mb-6 flex justify-center">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-32 w-24 rounded-[50%] object-cover border border-brand-gold/40 shadow-soft"
                />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">{founder.role}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{founder.name}</h3>
              <p className="mt-5 text-slate-300">{founder.body}</p>
            </AnimatedGlassCard>
          ))}
        </div>
      </section>

      <section id="portfolio" className="py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Portfolio</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Program, layanan, dan kolaborasi yang terus berkembang seiring kebutuhan masyarakat.</h2>
            <p className="max-w-2xl text-slate-200">
              Vidia mengembangkan ekosistem pendidikan, pelatihan, penerbitan, dan pengembangan SDM yang relevan dengan kebutuhan dunia industri, akademik, dan komunitas.
            </p>
            <a href="https://www.vidia-visidharmaindonesia.com/portfolio.html" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft hover:bg-amber-300">
              Lihat Selengkapnya
            </a>
          </div>
          <AnimatedGlassCard animation="fade" className="p-4">
            <div className="grid gap-4">
              {portfolioHighlights.map((item, index) => (
                <AnimatedGlassCard key={item} animation="fade" delay={index * 120} className="p-5">
                  <p className="text-slate-100">{item}</p>
                </AnimatedGlassCard>
              ))}
            </div>
          </AnimatedGlassCard>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeader
              title="Contact Us"
              description="Hubungi tim kami untuk konsultasi seputar pendidikan, pelatihan, penerbitan, maupun kolaborasi strategis."
            />
            <AnimatedGlassCard className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Office</p>
              <p className="mt-4 whitespace-pre-line text-slate-300">{contactInfo.office}</p>
            </AnimatedGlassCard>
          </div>
          <AnimatedGlassCard className="p-6">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Kontak</p>
                <div className="mt-4 space-y-3 text-slate-300">
                  <p><span className="font-semibold text-white">Email:</span> {contactInfo.email}</p>
                  <p><span className="font-semibold text-white">Telp:</span> {contactInfo.phone}</p>
                </div>
              </div>
              <a href={contactInfo.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft hover:bg-amber-400">
                Hubungi melalui WhatsApp
              </a>
            </div>
          </AnimatedGlassCard>
        </div>
      </section>
    </div>
  )
}

export default HomePage
