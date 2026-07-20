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
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  eyebrow: 'Residential & commercial framing',
  title: 'Strong frames. Solid futures.',
  description:
    'Servicios profesionales de framing para proyectos residenciales y comerciales, construidos con precision, oficio y un equipo que cuida cada detalle.',
  image: images.hero,
}

export const services = [
  {
    title: 'New Construction',
    description: 'Framing completo para casas, garajes, patios, decks y nuevas estructuras.',
    Icon: Home,
  },
  {
    title: 'Additions & Remodels',
    description: 'Ampliaciones, segundos pisos y ajustes estructurales para crecer con orden.',
    Icon: Building2,
  },
  {
    title: 'Roof Framing',
    description: 'Estructuras de techo firmes, listas para resistir clima, carga y tiempo.',
    Icon: HardHat,
  },
  {
    title: 'Fence & Porches',
    description: 'Porches, cercas y estructuras exteriores con materiales confiables.',
    Icon: Hammer,
  },
  {
    title: 'Repairs & Replacement',
    description: 'Reparaciones, reemplazos y mejoras con acabado limpio y seguro.',
    Icon: Wrench,
  },
]

export const benefits = [
  {
    title: 'Experienced Team',
    description: 'Equipo con anos de experiencia en obra residencial y comercial.',
    Icon: UsersRound,
  },
  {
    title: 'Quality Materials',
    description: 'Seleccionamos materiales durables para estructuras mas fuertes.',
    Icon: BadgeCheck,
  },
  {
    title: 'On Time & Budget',
    description: 'Planificacion clara para cumplir tiempos, costos y expectativas.',
    Icon: Clock3,
  },
  {
    title: 'Licensed & Insured',
    description: 'Trabajo protegido, responsable y alineado con estandares de obra.',
    Icon: ShieldCheck,
  },
  {
    title: 'Customer Satisfaction',
    description: 'Comunicacion directa y resultados que el cliente puede recomendar.',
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
