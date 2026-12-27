import { useEffect } from 'react'
import SectionHeader from '../components/SectionHeader'
import { publicationWhatsappUrl } from '../data/siteData'
import heroImage900 from '../assets/publication/optimized/hero-students-900.webp'
import heroImage1600 from '../assets/publication/optimized/hero-students-1600.webp'
import bookPresentationFront540 from '../assets/publication/optimized/book-presentation-front-540.webp'
import bookPresentationFront900 from '../assets/publication/optimized/book-presentation-front-900.webp'
import bookPresentationBack540 from '../assets/publication/optimized/book-presentation-back-540.webp'
import bookPresentationBack900 from '../assets/publication/optimized/book-presentation-back-900.webp'
import freeBadge from '../assets/publication/optimized/free-badge-180.webp'
import authorPhoto from '../assets/publication/optimized/author-256.webp'
import editorPhoto from '../assets/publication/optimized/editor-256.webp'
import cooperativePerspective700 from '../assets/publication/optimized/coop-perspective-700.webp'
import cooperativePerspective1200 from '../assets/publication/optimized/coop-perspective-1200.webp'
import cooperativeBack640 from '../assets/publication/optimized/coop-back-640.webp'
import cooperativeBack1000 from '../assets/publication/optimized/coop-back-1000.webp'
import cooperativeCover640 from '../assets/publication/optimized/coop-cover-640.webp'
import cooperativeCover1000 from '../assets/publication/optimized/coop-cover-1000.webp'
import upcomingKematian360 from '../assets/publication/optimized/upcoming-kematian-360.webp'
import upcomingKematian720 from '../assets/publication/optimized/upcoming-kematian-720.webp'
import upcomingKawinSiri360 from '../assets/publication/optimized/upcoming-kawin-siri-360.webp'
import upcomingKawinSiri720 from '../assets/publication/optimized/upcoming-kawin-siri-720.webp'
import upcomingRoya360 from '../assets/publication/optimized/upcoming-roya-360.webp'
import upcomingRoya720 from '../assets/publication/optimized/upcoming-roya-720.webp'
import upcomingJandaDuda360 from '../assets/publication/optimized/upcoming-janda-duda-360.webp'
import upcomingJandaDuda720 from '../assets/publication/optimized/upcoming-janda-duda-720.webp'
import upcomingReview360 from '../assets/publication/optimized/upcoming-review-360.webp'
import upcomingReview720 from '../assets/publication/optimized/upcoming-review-720.webp'
import upcomingKomparisi360 from '../assets/publication/optimized/upcoming-komparisi-360.webp'
import upcomingKomparisi720 from '../assets/publication/optimized/upcoming-komparisi-720.webp'
import upcomingPenjara360 from '../assets/publication/optimized/upcoming-penjara-360.webp'
import upcomingPenjara720 from '../assets/publication/optimized/upcoming-penjara-720.webp'
import upcomingPenanggung360 from '../assets/publication/optimized/upcoming-penanggung-360.webp'
import upcomingPenanggung720 from '../assets/publication/optimized/upcoming-penanggung-720.webp'
import upcomingFidusia360 from '../assets/publication/optimized/upcoming-fidusia-360.webp'
import upcomingFidusia720 from '../assets/publication/optimized/upcoming-fidusia-720.webp'

const quote =
  'Kompetensi yang hebat lahir dari semangat belajar berkelanjutan. Pengetahuan yang kuat, datang dari sumber yang tepat.'

const featuredSpecs = [
  'Isi: lebih dari 1000 halaman, 17 bab, lebih dari 140 sub bab.',
  'Materi menggabungkan teori dan praktik.',
  'Fisik: hard cover dan jahit dengan kertas berkualitas dan ringan.',
  'Penerbit: PT Visi Dharma Indonesia.',
  'Pencetak: PT Gramedia.',
  'Soft copy format Google Drive berisi lebih dari 175 peraturan, 12 Putusan Mahkamah Konstitusi, dan 19 Surat Edaran Mahkamah Agung yang relevan dengan kredit.',
]

const cooperativeSpecs = [
  'Buku hukum premium dengan ketebalan lebih dari 900 halaman.',
  'Diperuntukkan bagi para praktisi koperasi simpan pinjam dan koperasi yang memiliki unit simpan pinjam.',
  'Isi: lebih dari 900 halaman, 17 bab, lebih dari 140 sub bab.',
  'Materi menggabungkan teori dan praktik.',
  'Fisik: hard cover dan jahit dengan kertas berkualitas dan ringan.',
  'Penerbit: PT Visi Dharma Indonesia.',
  'Pencetak: PT Gramedia.',
]

const upcomingPublications = [
  { title: 'Kematian Perdata Civiliter Mortuus', image: upcomingKematian720, srcSet: `${upcomingKematian360} 360w, ${upcomingKematian720} 720w`, width: 720, height: 997 },
  { title: 'Kawin Siri', image: upcomingKawinSiri720, srcSet: `${upcomingKawinSiri360} 360w, ${upcomingKawinSiri720} 720w`, width: 720, height: 998 },
  { title: 'Roya Biasa, Roya Parsial, dan Roya Pasang', image: upcomingRoya720, srcSet: `${upcomingRoya360} 360w, ${upcomingRoya720} 720w`, width: 720, height: 1000 },
  { title: 'Janda Duda Cerai Mati-Cerai Hidup', image: upcomingJandaDuda720, srcSet: `${upcomingJandaDuda360} 360w, ${upcomingJandaDuda720} 720w`, width: 720, height: 1006 },
  { title: 'Review Perjanjian Kredit Bank', image: upcomingReview720, srcSet: `${upcomingReview360} 360w, ${upcomingReview720} 720w`, width: 720, height: 996 },
  { title: 'Komparisi Gerbang Penjaga Keabsahan Akta', image: upcomingKomparisi720, srcSet: `${upcomingKomparisi360} 360w, ${upcomingKomparisi720} 720w`, width: 720, height: 1006 },
  { title: 'Penjara dan Rutan', image: upcomingPenjara720, srcSet: `${upcomingPenjara360} 360w, ${upcomingPenjara720} 720w`, width: 720, height: 994 },
  { title: 'Mengejar Penanggung ke "Ujung Dunia"', image: upcomingPenanggung720, srcSet: `${upcomingPenanggung360} 360w, ${upcomingPenanggung720} 720w`, width: 720, height: 995 },
  { title: 'Sengkarut Hukum Fidusia', image: upcomingFidusia720, srcSet: `${upcomingFidusia360} 360w, ${upcomingFidusia720} 720w`, width: 720, height: 985 },
]

const emailUrl =
  'mailto:vidiainstitute@gmail.com?subject=Pemesanan%20Buku%20Vidia&body=Halo%20Vidia%2C%20saya%20ingin%20memesan%20buku%20publikasi%20Vidia.'

function GlassCard({ children, className = '' }) {
  return (
    <div className={`rounded-[1.5rem] border border-brand-gold/25 bg-white/[0.07] shadow-soft backdrop-blur-xl ${className}`}>
      {children}
    </div>
  )
}

function SpecList({ items }) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <div key={item} className="rounded-[1.5rem] border border-brand-gold/25 bg-slate-950/45 p-5 shadow-sm">
          <p className="text-sm leading-6 text-slate-300">{item}</p>
        </div>
      ))}
    </div>
  )
}

function PublicationPage() {
  useEffect(() => {
    document.title = 'Publication | Vidia'

    const description =
      'Publikasi Vidia: buku hukum premium, profil penulis dan editor, informasi pemesanan, serta publikasi hukum berikutnya.'
    let meta = document.querySelector('meta[name="description"]')

    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }

    meta.setAttribute('content', description)
  }, [])

  return (
    <div id="top" className="overflow-hidden">
      <section className="relative flex min-h-[60vh] items-center overflow-hidden text-white lg:min-h-[75vh]">
        <img
          src={heroImage1600}
          srcSet={`${heroImage900} 900w, ${heroImage1600} 1600w`}
          sizes="100vw"
          alt=""
          width="1600"
          height="1067"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#071A2F]/60" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#0f172a]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="relative z-10 max-w-2xl space-y-8">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Publication</p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                SDM Kompeten, Usaha Tangguh
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-200">"{quote}"</p>
            </div>
            <a href="#ordering" className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft hover:bg-amber-400">
              Pesan buku
            </a>
          </div>

        </div>
      </section>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              title="Book Presentation"
              description="Publikasi hukum premium untuk lawyer, notaris, mahasiswa hukum, dan praktisi yang membutuhkan pemahaman kredit perbankan dari berbagai aspek hukum."
            />
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <GlassCard className="p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={bookPresentationFront900}
                  srcSet={`${bookPresentationFront540} 540w, ${bookPresentationFront900} 900w`}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw"
                  alt="Sampul depan buku Mitigasi Risiko Kredit dan Penanganan Kredit Bermasalah"
                  width="900"
                  height="1283"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full max-w-full rounded-[1.5rem] border border-brand-gold/30 object-contain shadow-soft sm:aspect-[1088/1551]"
                />
                <img
                  src={bookPresentationBack900}
                  srcSet={`${bookPresentationBack540} 540w, ${bookPresentationBack900} 900w`}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw"
                  alt="Sampul belakang buku Mitigasi Risiko Kredit dan Penanganan Kredit Bermasalah"
                  width="900"
                  height="1292"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full max-w-full rounded-[1.5rem] border border-brand-gold/30 object-contain shadow-soft sm:aspect-[1065/1529]"
                />
              </div>
              <GlassCard className="mt-4 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-gold">Segera Terbit</p>
                <p className="mt-3 text-lg font-semibold text-white">Buku hukum premium dengan ketebalan lebih dari 1000 halaman.</p>
              </GlassCard>
            </GlassCard>

            <div className="space-y-6">
              <GlassCard className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Segera Terbit</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">
                  A Legal Banking Handbook for Lawyers, Notaries and Law Students: Memahami Kredit Perbankan dari Berbagai Aspek Hukum
                </h2>
                <p className="mt-5 text-slate-300">
                  Penulis: Libertus S. Pane, S.H., M.Kn., seorang advokat, penulis, eks praktisi perbankan, Badan Penyehatan Perbankan Nasional, dan praktisi lelang.
                </p>
              </GlassCard>
              <SpecList items={featuredSpecs} />
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <GlassCard className="p-6">
                <div className="flex flex-col gap-6 sm:flex-row">
                  <img
                    src={authorPhoto}
                    alt="Libertus S. Pane"
                    width="256"
                    height="256"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-32 w-32 shrink-0 rounded-full border border-brand-gold/40 object-cover shadow-soft sm:mx-0"
                  />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Penulis</p>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Libertus S. Pane, S.H., M.Kn.</h2>
                    <p className="mt-5 text-slate-300">
                      Berpengalaman 28 tahun di bidang hukum di berbagai perusahaan dan lembaga pemerintahan sebagai in-house lawyer dan remedial bank, group head pada Badan Penyehatan Perbankan Nasional merangkap juru sita, direktur balai lelang swasta, advokat, dan investigator. Trainer tamu di berbagai lembaga pelatihan dengan basis peserta lebih dari 10.000 orang praktisi perkreditan.
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex flex-col gap-6 sm:flex-row">
                  <img
                    src={editorPhoto}
                    alt="Budhi Risianto Y.A."
                    width="256"
                    height="256"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-32 w-32 shrink-0 rounded-full border border-brand-gold/40 object-cover shadow-soft sm:mx-0"
                  />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Editor</p>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Budhi Risianto Y.A., S.H.</h2>
                    <p className="mt-5 text-slate-300">
                      Menjalani karir panjang di dunia perbankan sejak tahun 1994-2016. Diawali di PT Bank Eksekutif Internasional Tbk, kemudian berlanjut di PT Bank Nusa Nasional Tbk, PT Bank Danamon Indonesia Tbk, PT Maybank Indonesia Tbk, dan terakhir di PT Bank Muamalat Indonesia Tbk. Semuanya di bagian hukum dengan berbagai jabatan. Saat ini menjadi Senior Counsellor pada Gunawan Darmawan Oktavian Candra, Advocates & Counsellors at Law.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        <section id="ordering" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="space-y-6">
              <SectionHeader
                title="Ordering Information"
                description="Buku diterbitkan secara print on demand: pesan dulu baru cetak."
              />
              <GlassCard className="p-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <img src={freeBadge} alt="Free soft copy" width="180" height="127" loading="lazy" decoding="async" className="h-20 w-28 object-contain" />
                  <p className="text-slate-300">
                    Soft copy pendukung tersedia dalam format Google Drive untuk melengkapi buku cetak.
                  </p>
                </div>
              </GlassCard>
            </div>

            <GlassCard className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Informasi dan Pemesanan</p>
              <div className="mt-5 space-y-3 text-slate-300">
                <p><span className="font-semibold text-white">WhatsApp:</span> +6281260079176 (Oya)</p>
                <p><span className="font-semibold text-white">Email:</span> vidiainstitute@gmail.com</p>
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={publicationWhatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft hover:bg-amber-400">
                  WhatsApp
                </a>
                <a href={emailUrl} className="inline-flex items-center justify-center rounded-full border border-brand-gold/30 bg-slate-950/60 px-6 py-3 text-sm font-semibold text-white shadow-soft hover:border-brand-gold/50 hover:text-brand-gold">
                  Email
                </a>
              </div>
            </GlassCard>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <GlassCard className="p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={cooperativeCover1000}
                  srcSet={`${cooperativeCover640} 640w, ${cooperativeCover1000} 1000w`}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw"
                  alt="Sampul depan buku Membangun Koperasi yang Tangguh"
                  width="1000"
                  height="1466"
                  loading="lazy"
                  decoding="async"
                  className="rounded-[1.5rem] border border-brand-gold/30 object-cover shadow-soft"
                />
                <img
                  src={cooperativeBack1000}
                  srcSet={`${cooperativeBack640} 640w, ${cooperativeBack1000} 1000w`}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw"
                  alt="Sampul belakang buku Membangun Koperasi yang Tangguh"
                  width="1000"
                  height="1434"
                  loading="lazy"
                  decoding="async"
                  className="rounded-[1.5rem] border border-brand-gold/30 object-cover shadow-soft"
                />
              </div>
              <img
                src={cooperativePerspective1200}
                srcSet={`${cooperativePerspective700} 700w, ${cooperativePerspective1200} 1200w`}
                sizes="(min-width: 1024px) 480px, 100vw"
                alt="Tampilan buku Membangun Koperasi yang Tangguh"
                width="1200"
                height="536"
                loading="lazy"
                decoding="async"
                className="mt-4 rounded-[1.5rem] border border-brand-gold/30 bg-white object-contain p-3 shadow-soft"
              />
            </GlassCard>

            <div className="space-y-6">
              <GlassCard className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Segera Terbit</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Membangun Koperasi yang Tangguh</h2>
                <p className="mt-5 text-slate-300">
                  Buku hukum premium untuk para praktisi koperasi simpan pinjam dan koperasi yang memiliki unit simpan pinjam.
                </p>
              </GlassCard>
              <SpecList items={cooperativeSpecs} />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              title="Upcoming Publications"
              description="Buku hukum bermutu lain dalam proses penerbitan."
            />
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingPublications.map((publication) => (
              <GlassCard key={publication.title} className="overflow-hidden p-4 transition duration-300 lg:hover:-translate-y-1 lg:hover:border-brand-gold/45 lg:hover:bg-white/[0.1]">
                <img
                  src={publication.image}
                  srcSet={publication.srcSet}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={`Sampul ${publication.title}`}
                  width={publication.width}
                  height={publication.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full rounded-[1.25rem] border border-brand-gold/25 object-cover shadow-soft"
                />
                <h3 className="mt-5 text-xl font-semibold text-white">{publication.title}</h3>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default PublicationPage
