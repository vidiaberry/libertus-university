import { useEffect, useRef, useState } from 'react'

const serviceIcons = [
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

function FeatureCard({ title, children, animation = 'from-right', delay = 0, iconIndex = 0 }) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const element = cardRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.2 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const hiddenClass = animation === 'from-right' ? 'translate-x-12 opacity-0' : '-translate-x-12 opacity-0'
  const icon = serviceIcons[iconIndex % serviceIcons.length]

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform rounded-[1.5rem] border border-brand-gold/25 bg-white/[0.07] p-5 shadow-soft backdrop-blur-xl transition duration-700 ease-out lg:hover:-translate-y-1 lg:hover:border-brand-gold/45 lg:hover:bg-white/[0.1] ${
        isVisible ? 'translate-x-0 opacity-100' : hiddenClass
      }`}
    >
      <div className="flex gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-5 w-5"
          >
            {icon}
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-slate-300">{children}</p>
        </div>
      </div>
    </div>
  )
}

export default FeatureCard
