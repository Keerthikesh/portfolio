import NavItemsProps from "@/types/NavItemsProps"

const social = {
  mail: 'akky.reddy62@gmail.com',
  github: 'keerthikesh',
  linkedin: 'https://www.linkedin.com'
}

const navItems: NavItemsProps[] = [
  {
    name: 'Home',
    href: '/',
    isNew: false
  },
  {
    name: 'Blog',
    href: '/blog',
    isNew: true
  },
  {
    name: 'Projects',
    href: '/projects',
    isNew: false
  },
  {
    name: 'About',
    href: '/about',
    isNew: false
  }
]

export {
  social,
  navItems
}
