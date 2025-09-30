import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import FeaturedProjects from '@/components/sections/FeaturedProjects'

export const metadata: Metadata = {
  title: 'Keerthikeshwar| Software Engineer',
  description:
    'Keerthikeshwar is a Software Engineer',
  robots: 'index, follow'
}

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
    </>
  )
}
