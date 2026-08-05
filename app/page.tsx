import { Hero } from '@/components/sections/Hero'
import { Problem } from '@/components/sections/Problem'
import { MeetIsaac } from '@/components/sections/MeetIsaac'
import { GravityEngine } from '@/components/sections/GravityEngine'
import { CatalystDemo } from '@/components/sections/CatalystDemo'
import { BrandDiscovery } from '@/components/sections/BrandDiscovery'
import { ContentStudio } from '@/components/sections/ContentStudio'
import { WorkflowSection } from '@/components/sections/WorkflowSection'
import { Publishing } from '@/components/sections/Publishing'
import { ContinuousLearning } from '@/components/sections/ContinuousLearning'
import { Workspace } from '@/components/sections/Workspace'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'

export default function Page() {
  return (
    <>
      <Hero />
      {/* The product, immediately — before any argument about why it exists. */}
      <Workspace />
      <Problem />
      <MeetIsaac />
      <GravityEngine />
      <CatalystDemo />
      <BrandDiscovery />
      <ContentStudio />
      <WorkflowSection />
      <Publishing />
      <ContinuousLearning />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  )
}
