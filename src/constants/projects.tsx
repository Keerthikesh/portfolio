import InlineLink from '@/components/ui/InlineLink'
import ProjectProps from '@/types/components/ProjectProps'
import LinkProps from '@/types/LinkProps'
import getGitHubUrl from '@/utils/getGitHubUrl'
import { social } from '@/constants'
import { RiExternalLinkFill, RiGithubFill } from '@remixicon/react'

const github: LinkProps = {
  label: 'Source code',
  icon: <RiGithubFill size={22} />
}

const live: LinkProps = {
  label: 'Live',
  icon: <RiExternalLinkFill size={22} />
}

const getLinks = (githubRepo: string, url?: string): LinkProps[] => {
  const links: LinkProps[] = [{ ...github, url: getGitHubUrl(githubRepo) }]
  if (url) {
    links.push({ ...live, url })
  }
  return links
}



const projects: ProjectProps[] = [
  {
    slug: 'Keerthikesh',
    featured: true,
    title: 'Keerthikesh',
    description:
      'My all-new personal website—this is the second and latest iteration—built with React and TypeScript.',
    techStacks: ['React', 'TypeScript', 'Tailwind CSS'],
    otherTechStacks: ['HTML/CSS', 'JavaScript'],
    category: 'Front-end development',
    links: getLinks('')
  },
 
]

export { projects }
