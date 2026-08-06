import {
  BadgeCheck,
  Building2,
  Clock3,
  Hammer,
  HardHat,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ThumbsUp,
  UsersRound,
  Wrench,
} from 'lucide-react'

import { images } from '../assets/images'

export const company = {
  name: 'Crazy Framers',
  tagline: 'We frame, you dream.',
  phone: '(281) 555-0137',
  email: 'info@crazyframers.com',
  address: '123 Construction Way, Katy, TX 77493',
  city: 'Houston, TX',
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/servicios' },
  { label: 'Our Work', href: '/proyectos' },
  { label: 'About Us', href: '/nosotros' },
  { label: 'Contact', href: '/contacto' },
]

export const hero = {
  eyebrow: 'Residential & commercial framing',
  title: 'Strong frames. Solid futures.',
  description:
    'Professional framing services for residential and commercial projects. Built with precision, experience, and a team that cares about every detail.',
  image: images.hero,
}

export const services = [
  {
    title: 'New Construction',
    description: 'Complete framing for homes, garages, patios, decks and new structures.',
    Icon: Home,
  },
  {
    title: 'Additions & Remodels',
    description: 'Additions, second stories, and structural framing to expand properly.',
    Icon: Building2,
  },
  {
    title: 'Roof Framing',
    description: 'Solid roof framing, ready to withstand weather, load, and time.',
    Icon: HardHat,
  },
  {
    title: 'Fence & Porches',
    description: 'Porches, fences and outdoor structures built with reliable materials.',
    Icon: Hammer,
  },
  {
    title: 'Repairs & Replacement',
    description: 'Repairs, replacements, and upgrades with a clean and safe finish.',
    Icon: Wrench,
  },
]

export const benefits = [
  {
    title: 'Experienced Team',
    description: 'Team with years of experience in residential and commercial framing.',
    Icon: UsersRound,
  },
  {
    title: 'Quality Materials',
    description: 'We select durable materials for stronger structures.',
    Icon: BadgeCheck,
  },
  {
    title: 'On Time & Budget',
    description: 'Clear planning to meet time, budget, and expectations.',
    Icon: Clock3,
  },
  {
    title: 'Licensed & Insured',
    description: 'Protected, responsible work aligned with construction standards.',
    Icon: ShieldCheck,
  },
  {
    title: 'Customer Satisfaction',
    description: 'Direct communication and results that clients can recommend.',
    Icon: ThumbsUp,
  },
]

export const projects = [
  {
    title: 'New Home Construction',
    category: 'Residential',
    image: images.projects[0],
  },
  {
    title: 'Home Addition',
    category: 'Remodeling',
    image: images.projects[1],
  },
  {
    title: 'Commercial Framing',
    category: 'Commercial',
    image: images.projects[2],
  },
  {
    title: 'Roof Framing',
    category: 'Structural',
    image: images.projects[3],
  },
]

export const areas = ['Houston, TX', 'Katy, TX', 'Cypress, TX', 'Spring, TX', 'Surrounding Areas']

export const contactItems = [
  { label: company.phone, href: `tel:${company.phone.replace(/\D/g, '')}`, Icon: Phone },
  { label: company.email, href: `mailto:${company.email}`, Icon: Mail },
  { label: company.address, href: '#contacto', Icon: MapPin },
]
