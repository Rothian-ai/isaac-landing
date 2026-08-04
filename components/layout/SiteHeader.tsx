'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Magnetic } from '@/components/motion/Magnetic'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#engine', label: 'The engine' },
  { href: '#catalyst', label: 'Try Isaac' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#learning', label: 'Learning' },
  { href: '#pricing', label: 'Pricing' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            'mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-6 lg:px-8',
            scrolled ? 'py-2.5' : 'py-4'
          )}
        >
          <div
            aria-hidden
            className={cn(
              'absolute inset-x-0 top-0 -z-10 h-full border-b backdrop-blur-xl transition-all duration-500',
              scrolled
                ? 'border-white/[0.07] bg-void/70 opacity-100'
                : 'border-transparent bg-transparent opacity-0'
            )}
          />

          <a
            href="#top"
            className="group flex items-center gap-2.5"
            aria-label="Isaac — home"
          >
            <Image
              src="/icons/isaac-mark.svg"
              alt=""
              width={30}
              height={30}
              priority
              className="transition-transform duration-700 group-hover:rotate-180"
            />
            <span className="flex items-baseline gap-2">
              <span className="font-display text-[17px] font-semibold tracking-tight text-white">
                Isaac
              </span>
              <span className="hidden font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint sm:inline">
                Social Catalyst
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-ink-muted transition-colors duration-300 hover:bg-white/[0.05] hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#cta"
              className="hidden rounded-full px-4 py-2 text-sm text-ink-muted transition-colors hover:text-white sm:inline-flex"
            >
              Sign in
            </a>
            <Magnetic strength={0.2} className="hidden sm:inline-block">
              <a href="#cta" className="btn-primary !px-5 !py-2.5 !text-[13px]">
                Start free
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden
          className="h-px origin-left bg-gradient-to-r from-catalyst-primary via-catalyst-secondary to-catalyst-accent"
          style={{ scaleX: scrollYProgress }}
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void/92 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="flex h-full flex-col justify-center gap-1 px-8"
              aria-label="Mobile"
            >
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: EASE }}
                  className="border-b border-white/[0.06] py-5 font-display text-3xl font-medium text-white"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#cta"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
                className="btn-primary mt-8 w-full"
              >
                Start free
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
