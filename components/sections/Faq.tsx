'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { WordReveal } from '@/components/motion/WordReveal'
import { FAQS } from '@/lib/data/product'

export function Faq() {
  return (
    <section id="faq" className="section relative">
      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-catalyst-accent" />
                Questions
              </span>
            </Reveal>
            <h2 className="display-section mt-5 text-balance">
              <WordReveal text="The things people ask first." highlight={['first.']} />
            </h2>
            <Reveal delay={0.1}>
              <p className="lede mt-6 max-w-sm text-pretty">
                Still curious about something? We answer everything in the first call — no
                qualification script.
              </p>
            </Reveal>
          </div>

          <Accordion.Root type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <Accordion.Item
                key={f.q}
                value={`item-${i}`}
                className="group border-b border-white/[0.07]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-white">
                    <span className="font-display text-lg font-medium text-white">
                      {f.q}
                    </span>
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-ink-muted transition-all duration-300 group-hover:border-catalyst-secondary/45 group-data-[state=open]:rotate-45 group-data-[state=open]:border-catalyst-secondary/60 group-data-[state=open]:text-catalyst-secondary">
                      <Plus size={14} />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="max-w-2xl pb-7 pr-12 text-[15px] leading-relaxed text-ink-muted text-pretty">
                    {f.a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  )
}
