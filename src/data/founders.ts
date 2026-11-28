export interface Founder {
  id: string
  name: string
  title: string
  roleShort: string
  company: string
  image: string
  initials: string
  linkedin: string
  website?: string
  bio: string
  quote: string
  responsibilities: string[]
}

export const FOUNDERS: Founder[] = [
  {
    id: 'bhargav',
    name: 'Bhargav Pachikolla',
    title: 'Co-Founder & Managing Director — Benvora Groups Pvt. Ltd. & KAATY',
    roleShort: 'CO-FOUNDER & MANAGING DIRECTOR',
    company: 'BENVORA GROUPS PVT LTD & KAATY',
    image: '/images/founders/bhargav.jpg',
    initials: 'BP',
    linkedin: 'https://www.linkedin.com/in/bhargav-pachikolla-20bb68330/',
    website: 'https://bhargavpachikolla.in',
    bio: "Bhargav Pachikolla is the Co-Founder and Managing Director of Benvora Groups Pvt. Ltd. and Co-Founder of KAATY. He drives the company's vision, product strategy, technology direction, and overall execution. He played a leading role in conceptualizing, designing, and developing KAATY, transforming the initial product vision into a complete digital ecosystem for campus dining and physical-space operations. He leads product design, development planning, architecture decisions, and institutional partnerships.",
    quote:
      'Building practical, scalable technology products that simplify complex real-world operations.',
    responsibilities: [
      'Company vision and business strategy',
      'Product ideation and product design',
      'Product architecture and development leadership',
      'Development planning and task allocation',
      'Engineering direction and technical decisions',
      'Full-stack integration and ecosystem development',
      'KAATY product strategy and business growth',
      'Institutional partnerships and deployments',
      'Overall product execution',
    ],
  },
  {
    id: 'nishanth',
    name: 'Nishanth Mariyada',
    title: 'Co-Founder & Director — Benvora Groups Pvt. Ltd. & KAATY',
    roleShort: 'CO-FOUNDER & DIRECTOR',
    company: 'BENVORA GROUPS PVT LTD & KAATY',
    image: '/images/founders/nishanth.jpg',
    initials: 'NM',
    linkedin: 'https://www.linkedin.com/in/nishanthmariyada/',
    bio: "Nishanth Mariyada is the Co-Founder and Director of Benvora Groups Pvt. Ltd. and Co-Founder of KAATY. He plays a core role in the engineering and technical development of the company's software products. Working closely with Bhargav, he drives the implementation of product requirements, core full-stack development, system integration, and technical execution powering the interconnected technology ecosystem behind KAATY and Benvora.",
    quote:
      'Translating product requirements into robust, interconnected software through relentless technical craftsmanship.',
    responsibilities: [
      'Core software development',
      'Full-stack engineering and implementation',
      'Backend and frontend development',
      'System integration',
      'Technical execution of product requirements',
      'Application development and maintenance',
      'Database and API integration',
      'Product deployment and engineering support',
    ],
  },
]
