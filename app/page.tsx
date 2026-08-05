import { Hero } from '@/components/sections/Hero'
import { Capabilities } from '@/components/sections/Capabilities'
import { MeetIsaac } from '@/components/sections/MeetIsaac'
import { CatalystDemo } from '@/components/sections/CatalystDemo'
import { Workspace } from '@/components/sections/Workspace'
import { GravityEngine } from '@/components/sections/GravityEngine'
import { Comparison } from '@/components/sections/Comparison'
import { ContinuousLearning } from '@/components/sections/ContinuousLearning'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'

export default function Page() {
  return (
    <>
      <Hero />
      {/* What it does, then who Isaac is, then proof — the workspace is where
          it all lives, so it lands after you have seen a campaign assemble. */}
      <Capabilities />
      <MeetIsaac />
      <CatalystDemo />
      <Workspace />
      <GravityEngine />
      <Comparison />
      <ContinuousLearning />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  )
}
