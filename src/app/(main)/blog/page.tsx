import Blog from '@/components/sections/Blog'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | Software Engineering Insights ',
  description:
    "Learn how I built my portfolio with React, TypeScript, and Tailwind CSS.",
  alternates: {
    canonical: ''
  }
}

export default function Page() {
  return (
    <Blog />
  )
}
