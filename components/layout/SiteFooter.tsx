import Image from 'next/image'
import { PLATFORMS } from '@/lib/data/platforms'
import { PlatformGlyph } from '@/components/ui/PlatformGlyph'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'The Gravity Engine', href: '#engine' },
      { label: 'Brand discovery', href: '#brand' },
      { label: 'Content studio', href: '#studio' },
      { label: 'Workflow & approvals', href: '#workflow' },
      { label: 'Analytics & learning', href: '#learning' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Workspace dashboard', href: '#workspace' },
      { label: 'Editorial calendar', href: '#calendar' },
      { label: 'Publishing destinations', href: '#channels' },
      { label: 'Organisations & roles', href: '#workflow' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#top' },
      { label: 'Careers', href: '#top' },
      { label: 'Changelog', href: '#top' },
      { label: 'Security', href: '#top' },
      { label: 'Contact', href: '#cta' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-40"
        style={{
          backgroundImage: 'url(/backgrounds/gravity-well.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      />

      <div className="container relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/icons/isaac-mark.svg"
                alt=""
                width={28}
                height={28}
                loading="lazy"
              />
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                Isaac
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              The Social Catalyst. Isaac creates, schedules and improves social content that
              keeps brands visible, relevant and engaging.
            </p>
            <p className="mt-5 font-display text-[15px] italic text-catalyst-secondary/90">
              &ldquo;Let&rsquo;s turn every idea into a conversation.&rdquo;
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-ink-muted transition-colors duration-300 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="rule my-10" />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
              Publishes to
            </span>
            {PLATFORMS.map((p) => (
              <PlatformGlyph key={p.id} id={p.id} size={15} className="opacity-55" />
            ))}
          </div>
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} Isaac. Built on the Rothian social platform.
          </p>
        </div>
      </div>
    </footer>
  )
}
