import Projects from '@/components/sections/Projects'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects | Full-stack Development',
  description: "Explore full-stack software projects featuring Spring Boot, Vue.js, Next.js, React, Laravel, and more!"
}

export default function Page() {
  return <Projects />
}
