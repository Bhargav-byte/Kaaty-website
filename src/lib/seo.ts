export type PageMetadata = {
  title: string
  description: string
  canonical: string
  robots?: string
  keywords?: string
  ogType?: string
  ogSiteName?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogUrl?: string
  twitterCard?: string
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
}

const BASE_URL = 'https://www.kaaty.co.in'
const DEFAULT_OG_IMAGE = `${BASE_URL}/logo.jpg`

export const ROUTE_METADATA: Record<string, PageMetadata> = {
  '/': {
    title: 'KAATY — Canteen, Restaurant POS & White-Label Ordering Software',
    description:
      'End-to-end POS billing, QR ordering, KDS, token displays & custom white-label apps for college canteens, restaurants, hotels, and food courts across India.',
    canonical: 'https://kaaty.co.in/',
    ogType: 'website',
    ogSiteName: 'KAATY',
    ogTitle: 'KAATY — Canteen, Restaurant POS & White-Label Ordering Software',
    ogDescription:
      'End-to-end POS billing, QR ordering, KDS, token displays & custom white-label apps for college canteens, restaurants, hotels, and food courts across India.',
    ogUrl: 'https://kaaty.co.in/',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'KAATY — Canteen, Restaurant POS & White-Label Ordering Software',
    twitterDescription:
      'End-to-end POS billing, QR ordering, KDS, token displays & custom white-label apps for college canteens, restaurants, hotels, and food courts across India.',
    twitterImage: DEFAULT_OG_IMAGE,
  },
  '/pricing': {
    title: 'Kaaty Pricing — Transparent Plans for Every Food Business',
    description:
      'Compare Kaaty Core, Growth, and Scale plans. Transparent POS billing, KDS, QR menu, and multi-outlet pricing with zero hidden fees.',
    canonical: `${BASE_URL}/pricing`,
    ogTitle: 'Kaaty Pricing — Plans for Every Food Business',
    ogDescription:
      'Transparent pricing for single outlets, high-volume campuses, and enterprise food courts.',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/demo': {
    title: 'Book a Free Demo — Kaaty Food-Tech Platform',
    description:
      'Experience Kaaty in action. Request a customized live walkthrough tailored to your college canteen, food court, or restaurant.',
    canonical: `${BASE_URL}/demo`,
    ogTitle: 'See Kaaty in Action — Book a Free Demo',
    ogDescription: 'A live, no-commitment walkthrough tailored to how your food business operates.',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/about': {
    title: 'About Us | KAATY — Campus Food Ordering & EPOS Ecosystem',
    description:
      'Discover the story behind KAATY by Benvora Groups Pvt. Ltd. Founded by Bhargav Pachikolla and Nishanth Mariyada, KAATY powers digital ordering, POS, KDS, and token displays for college canteens, food courts, and restaurants.',
    canonical: 'https://kaaty.co.in/about-us',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    keywords:
      'KAATY, KAATY POS, campus canteen ordering app, college canteen POS India, food court EPOS, kitchen display system KDS, digital token board, Benvora Groups Pvt Ltd, Bhargav Pachikolla, Nishanth Mariyada, Hyderabad food-tech startup',
    ogType: 'website',
    ogSiteName: 'KAATY',
    ogTitle: 'About Us | KAATY — Built for Physical Spaces. Engineered for Speed.',
    ogDescription:
      'From a 40-minute college canteen queue to a complete SaaS EPOS ecosystem. Meet the founders and the story behind KAATY.',
    ogUrl: 'https://kaaty.co.in/about-us',
    ogImage: 'https://kaaty.co.in/images/og-about.jpg',
    twitterCard: 'summary_large_image',
    twitterTitle: 'About Us | KAATY — Built for Physical Spaces. Engineered for Speed.',
    twitterDescription:
      'From a 40-minute college canteen queue to a complete SaaS EPOS ecosystem. Meet the founders and the story behind KAATY.',
    twitterImage: 'https://kaaty.co.in/images/og-about.jpg',
  },
  '/about-us': {
    title: 'About Us | KAATY — Campus Food Ordering & EPOS Ecosystem',
    description:
      'Discover the story behind KAATY by Benvora Groups Pvt. Ltd. Founded by Bhargav Pachikolla and Nishanth Mariyada, KAATY powers digital ordering, POS, KDS, and token displays for college canteens, food courts, and restaurants.',
    canonical: 'https://kaaty.co.in/about-us',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    keywords:
      'KAATY, KAATY POS, campus canteen ordering app, college canteen POS India, food court EPOS, kitchen display system KDS, digital token board, Benvora Groups Pvt Ltd, Bhargav Pachikolla, Nishanth Mariyada, Hyderabad food-tech startup',
    ogType: 'website',
    ogSiteName: 'KAATY',
    ogTitle: 'About Us | KAATY — Built for Physical Spaces. Engineered for Speed.',
    ogDescription:
      'From a 40-minute college canteen queue to a complete SaaS EPOS ecosystem. Meet the founders and the story behind KAATY.',
    ogUrl: 'https://kaaty.co.in/about-us',
    ogImage: 'https://kaaty.co.in/images/og-about.jpg',
    twitterCard: 'summary_large_image',
    twitterTitle: 'About Us | KAATY — Built for Physical Spaces. Engineered for Speed.',
    twitterDescription:
      'From a 40-minute college canteen queue to a complete SaaS EPOS ecosystem. Meet the founders and the story behind KAATY.',
    twitterImage: 'https://kaaty.co.in/images/og-about.jpg',
  },
  '/resources': {
    title: 'Resources & Case Studies — Kaaty Food-Tech',
    description:
      'Guides, deployment playbooks, and campus canteen case studies from food businesses powered by Kaaty.',
    canonical: `${BASE_URL}/resources`,
    ogTitle: 'Resources & Insights — Kaaty',
    ogDescription:
      'Explore real deployment playbooks and customer journeys from operators using Kaaty.',
    ogImage: DEFAULT_OG_IMAGE,
  },
  // Products
  '/products/pos': {
    title: 'Kaaty POS — Lightning-Fast Billing Engine for Peak Hours',
    description:
      'Three-tap order entry, offline continuity, and split-second thermal printing designed for 500+ orders per hour.',
    canonical: `${BASE_URL}/products/pos`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/kds': {
    title: 'Kaaty KDS — Station-Wise Kitchen Display System',
    description:
      'Eliminate paper tickets. Color-coded order aging, station routing, and kitchen display screens keep cooks aligned.',
    canonical: `${BASE_URL}/products/kds`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/mobile-app': {
    title: "Kaaty Mobile App — Your Food Business, Right in Your Customers' Hands",
    description:
      'Give customers a convenient way to explore your menu, place orders, and follow their order status through a branded Kaaty mobile ordering experience.',
    canonical: `${BASE_URL}/products/mobile-app`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/business-app': {
    title: 'Kaaty Business App — Your Business. In Your Hands.',
    description:
      'Stay connected to your food business wherever you are. Monitor performance, track settlements, manage menu and stock, and keep an eye on your operations — all from the Kaaty Business App.',
    canonical: `${BASE_URL}/products/business-app`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/business': {
    title: 'Kaaty Business App — Your Business. In Your Hands.',
    description:
      'Stay connected to your food business wherever you are. Monitor performance, track settlements, manage menu and stock, and keep an eye on your operations — all from the Kaaty Business App.',
    canonical: `${BASE_URL}/products/business-app`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/vendor': {
    title: 'Kaaty Vendor App — Mobile Billing for Stalls & Counters',
    description:
      'Turn any Android smartphone into a handheld POS terminal with built-in camera barcode and QR scanning.',
    canonical: `${BASE_URL}/products/vendor`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/token-board': {
    title: 'Kaaty Token Board — Visual Order Status Screen',
    description:
      'Full-screen smart TV display showing preparing vs ready orders to keep pickup counters calm and orderly.',
    canonical: `${BASE_URL}/products/token-board`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/qr-ordering': {
    title: 'Kaaty QR Ordering — Scan. Order. Enjoy.',
    description:
      'Let guests order from their table with a simple scan — explore digital menus, place orders, and pay directly from smartphone browsers with zero app installation required.',
    canonical: `${BASE_URL}/products/qr-ordering`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/products/kiosk': {
    title: 'Kaaty Kiosk — Self-Ordering Terminals for High-Traffic Outlets',
    description:
      'Cut queue lengths in half with interactive touchscreen ordering kiosks and integrated EDC card & UPI payments.',
    canonical: `${BASE_URL}/products/kiosk`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  // Solutions Hub
  '/solutions': {
    title: 'Industry Solutions — Kaaty Food-Tech Platform',
    description:
      'Purpose-built operational workflows for restaurants, cafes, cloud kitchens, food courts, college canteens, hotels, and bakeries. One platform for every food business.',
    canonical: `${BASE_URL}/solutions`,
    ogTitle: 'F&B Industry Solutions — Kaaty',
    ogDescription:
      'Purpose-built food-tech solutions for restaurants, cafes, cloud kitchens, food courts, and campus dining.',
    ogImage: DEFAULT_OG_IMAGE,
  },
  // Individual Industry Solutions
  '/solutions/college-canteens': {
    title: 'Kaaty for College Canteens — Campus Food-Tech & Student Wallets',
    description:
      'Built specifically for campus food operations: manage peak rush between classes, multi-stall campus food courts, and prepaid student IDs.',
    canonical: `${BASE_URL}/solutions/college-canteens`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/restaurants': {
    title: 'Kaaty for Restaurants — POS, Kitchen & Table Management',
    description:
      'Streamline floor operations with visual table layouts, steward ordering, split bills, and kitchen coordination.',
    canonical: `${BASE_URL}/solutions/restaurants`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/cafes': {
    title: 'Kaaty for Cafes — Quick Service POS & Beverage Modifiers',
    description:
      'Fast counter ordering with milk preferences, beverage temperatures, and customer loyalty tracking.',
    canonical: `${BASE_URL}/solutions/cafes`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/food-courts': {
    title: 'Kaaty for Food Courts — Multi-Vendor Unified Command',
    description:
      'Run multi-brand food courts with centralized kiosks, automated tenant revenue settlements, and common token boards.',
    canonical: `${BASE_URL}/solutions/food-courts`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/cloud-kitchens': {
    title: 'Kaaty for Cloud Kitchens — Multi-Brand Kitchen Operations',
    description:
      'Manage multi-brand virtual kitchens, station-based prep lines, packaging checklists, and rider handovers from a single kitchen console.',
    canonical: `${BASE_URL}/solutions/cloud-kitchens`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/hotels': {
    title: 'Kaaty for Hotels — In-Room Dining & Multi-Outlet Food Operations',
    description:
      'In-room QR dining, banquet orders, room folio charge posting, and multi-kitchen management for hospitality venues.',
    canonical: `${BASE_URL}/solutions/hotels`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/bakeries': {
    title: 'Kaaty for Bakeries — Piece & Weight Billing, Cake Advance Orders',
    description:
      'Bakery retail POS with weight-based calculation, custom cake advance bookings, and fresh batch production scheduling.',
    canonical: `${BASE_URL}/solutions/bakeries`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/ice-cream-parlours': {
    title: 'Kaaty for Ice Cream Parlours — Speedy Scoop POS & Kiosks',
    description:
      'Single-tap flavor selection, sundae topping modifiers, live tub stockout toggles, and self-ordering parlour kiosks.',
    canonical: `${BASE_URL}/solutions/ice-cream-parlours`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/solutions/white-label': {
    title: 'White-Label Restaurant, Hotel & Canteen Software | KAATY',
    description:
      "Build your own branded ordering app, POS, KDS, and token display with KAATY's white-label food-tech platform. End-to-end custom software for restaurants, hotels, and canteens.",
    canonical: 'https://kaaty.co.in/solutions/white-label',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    keywords:
      'white-label restaurant software, custom canteen ordering app, white-label food ordering app India, restaurant POS white label, custom hotel dining POS, multi-outlet food software, KAATY white label',
    ogType: 'website',
    ogSiteName: 'KAATY',
    ogTitle: 'White-Label Restaurant, Hotel & Canteen Software | KAATY',
    ogDescription:
      "Build your own branded ordering app, POS, KDS, and token display with KAATY's white-label food-tech platform. End-to-end custom software for restaurants, hotels, and canteens.",
    ogUrl: 'https://kaaty.co.in/solutions/white-label',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'White-Label Restaurant, Hotel & Canteen Software | KAATY',
    twitterDescription:
      "Build your own branded ordering app, POS, KDS, and token display with KAATY's white-label food-tech platform. End-to-end custom software for restaurants, hotels, and canteens.",
    twitterImage: DEFAULT_OG_IMAGE,
  },
  // Integrations
  '/integrations/easebuzz': {
    title: 'Easebuzz Integration — Payment Gateway for Kaaty',
    description:
      'Automated split payouts, instant refund processing, and dynamic UPI QR billing powered by Easebuzz.',
    canonical: `${BASE_URL}/integrations/easebuzz`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/razorpay': {
    title: 'Razorpay Integration — Kaaty Food-Tech Payments',
    description:
      'Accept credit cards, debit cards, net banking, and UPI payments seamlessly at counter and mobile checkout.',
    canonical: `${BASE_URL}/integrations/razorpay`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/phonepe': {
    title: 'PhonePe Integration — Dynamic QR Soundbox & Payments for Kaaty',
    description:
      'Dynamic on-screen UPI QR codes with real-time soundbox audio payment confirmation directly at the billing desk.',
    canonical: `${BASE_URL}/integrations/phonepe`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/pine-labs': {
    title: 'Pine Labs Integration — EDC Smart POS Hardware for Kaaty',
    description:
      'Sync billing totals directly to Pine Labs Plutus card machines with zero manual amount typing.',
    canonical: `${BASE_URL}/integrations/pine-labs`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/thermal-printer': {
    title: 'Thermal Printer Integration — Kaaty ESC/POS Receipt Printing',
    description:
      'Support for 2-inch and 3-inch USB, Ethernet, and Bluetooth thermal printers for split-second receipt and KOT generation.',
    canonical: `${BASE_URL}/integrations/thermal-printer`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/swiggy': {
    title: 'Swiggy Integration — Two-Way Menu & Order Sync for Kaaty',
    description:
      'Receive Swiggy orders directly in your Kaaty KDS with automated stock marking and rider arrival alerts.',
    canonical: `${BASE_URL}/integrations/swiggy`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/zomato': {
    title: 'Zomato Integration — Direct KDS Order Sync for Kaaty',
    description:
      'Auto-accept Zomato online orders into kitchen tickets without juggling multiple tablets.',
    canonical: `${BASE_URL}/integrations/zomato`,
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/integrations/ondc': {
    title: 'ONDC Integration — Open Network for Digital Commerce on Kaaty',
    description:
      'List your outlet catalog across buyer apps on the Open Network for Digital Commerce with zero middleman commissions.',
    canonical: `${BASE_URL}/integrations/ondc`,
    ogImage: DEFAULT_OG_IMAGE,
  },
}

export function generateJsonLd(cleanPath: string): object[] {
  if (cleanPath === '/about-us' || cleanPath === '/about') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': 'https://kaaty.co.in/about-us#webpage',
            url: 'https://kaaty.co.in/about-us',
            name: 'About Us | KAATY — Campus Food Ordering & EPOS Ecosystem',
            description:
              'Discover the story behind KAATY by Benvora Groups Pvt. Ltd. Founded by Bhargav Pachikolla and Nishanth Mariyada, KAATY powers digital ordering, POS, KDS, and token displays for college canteens, food courts, and restaurants.',
            mainEntity: {
              '@id': 'https://kaaty.co.in/#organization',
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://kaaty.co.in/about-us#breadcrumb',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://kaaty.co.in',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'About Us',
                item: 'https://kaaty.co.in/about-us',
              },
            ],
          },
          {
            '@type': 'Organization',
            '@id': 'https://kaaty.co.in/#organization',
            name: 'KAATY',
            alternateName: 'KAATY by Benvora Groups Pvt. Ltd.',
            url: 'https://kaaty.co.in',
            logo: 'https://kaaty.co.in/logo.png',
            foundingDate: '2025-04-24',
            parentOrganization: {
              '@type': 'Organization',
              name: 'Benvora Groups Pvt. Ltd.',
              url: 'https://benvora.co.in',
            },
            areaServed: 'India',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Hyderabad',
              addressRegion: 'Telangana',
              addressCountry: 'IN',
            },
            founder: [
              {
                '@id': 'https://kaaty.co.in/about-us#bhargav-pachikolla',
              },
              {
                '@id': 'https://kaaty.co.in/about-us#nishanth-mariyada',
              },
            ],
          },
          {
            '@type': 'Person',
            '@id': 'https://kaaty.co.in/about-us#bhargav-pachikolla',
            name: 'Bhargav Pachikolla',
            jobTitle: 'Co-Founder & Managing Director',
            worksFor: {
              '@type': 'Organization',
              name: 'KAATY / Benvora Groups Pvt. Ltd.',
            },
            sameAs: [
              'https://www.linkedin.com/in/bhargav-pachikolla-20bb68330/',
              'https://bhargavpachikolla.in',
            ],
            image: 'https://kaaty.co.in/images/founders/bhargav.jpg',
          },
          {
            '@type': 'Person',
            '@id': 'https://kaaty.co.in/about-us#nishanth-mariyada',
            name: 'Nishanth Mariyada',
            jobTitle: 'Co-Founder & Director',
            worksFor: {
              '@type': 'Organization',
              name: 'KAATY / Benvora Groups Pvt. Ltd.',
            },
            sameAs: ['https://www.linkedin.com/in/nishanthmariyada/'],
            image: 'https://kaaty.co.in/images/founders/nishanth.jpg',
          },
        ],
      },
    ]
  }

  if (cleanPath === '/solutions/white-label') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://kaaty.co.in/solutions/white-label#software',
            name: 'KAATY White-Label & Custom Food-Tech Platform',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, Android, iOS',
            description:
              "Build your own branded ordering app, POS, KDS, and token display with KAATY's white-label food-tech platform. End-to-end custom software for restaurants, hotels, and canteens.",
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
            },
            publisher: {
              '@type': 'Organization',
              name: 'KAATY',
              url: 'https://kaaty.co.in',
              logo: 'https://kaaty.co.in/logo.png',
              parentOrganization: {
                '@type': 'Organization',
                name: 'Benvora Groups Pvt. Ltd.',
                url: 'https://benvora.co.in',
              },
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://kaaty.co.in/solutions/white-label#breadcrumb',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://kaaty.co.in',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Solutions',
                item: 'https://kaaty.co.in/solutions',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'White-Label & Custom Solutions',
                item: 'https://kaaty.co.in/solutions/white-label',
              },
            ],
          },
        ],
      },
    ]
  }

  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Kaaty',
      url: BASE_URL,
      logo: `${BASE_URL}/logo.jpg`,
      sameAs: ['https://www.instagram.com/kaaty.app', 'https://www.linkedin.com/company/kaaty'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Kaaty Food-Tech Platform',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Android, iOS',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
  ]

  // Breadcrumbs
  const parts = cleanPath.split('/').filter(Boolean)
  if (parts.length > 0) {
    const itemList = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${BASE_URL}/`,
      },
    ]

    let curr = ''
    parts.forEach((p, idx) => {
      curr += `/${p}`
      const capitalized = p.charAt(0).toUpperCase() + p.slice(1).replace(/-/g, ' ')
      itemList.push({
        '@type': 'ListItem',
        position: idx + 2,
        name: capitalized,
        item: `${BASE_URL}${curr}`,
      })
    })

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: itemList,
    })
  }

  return schemas
}

export function updatePageMetadata(path: string): void {
  const cleanPath = path.split('?')[0].replace(/\/$/, '') || '/'
  const meta = ROUTE_METADATA[cleanPath] || {
    title: 'Kaaty — One Platform. Every Food Business.',
    description:
      'Kaaty is the all-in-one food-tech platform for POS billing, kitchen operations, QR ordering, kiosks, and analytics.',
    canonical: `${BASE_URL}${cleanPath}`,
    ogImage: DEFAULT_OG_IMAGE,
  }

  document.title = meta.title

  // Meta description
  let descTag = document.querySelector('meta[name="description"]')
  if (!descTag) {
    descTag = document.createElement('meta')
    descTag.setAttribute('name', 'description')
    document.head.appendChild(descTag)
  }
  descTag.setAttribute('content', meta.description)

  // Canonical link
  let canonicalTag = document.querySelector('link[rel="canonical"]')
  if (!canonicalTag) {
    canonicalTag = document.createElement('link')
    canonicalTag.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalTag)
  }
  canonicalTag.setAttribute('href', meta.canonical)

  // Robots
  if (meta.robots) {
    setMetaName('robots', meta.robots)
  }

  // Keywords
  if (meta.keywords) {
    setMetaName('keywords', meta.keywords)
  }

  // Open Graph
  const ogTitle = meta.ogTitle || meta.title
  const ogDesc = meta.ogDescription || meta.description
  const ogImg = meta.ogImage || DEFAULT_OG_IMAGE
  const ogUrl = meta.ogUrl || meta.canonical

  setMetaProperty('og:type', meta.ogType || 'website')
  setMetaProperty('og:site_name', meta.ogSiteName || 'KAATY')
  setMetaProperty('og:title', ogTitle)
  setMetaProperty('og:description', ogDesc)
  setMetaProperty('og:url', ogUrl)
  setMetaProperty('og:image', ogImg)

  // Twitter
  setMetaName('twitter:card', meta.twitterCard || 'summary_large_image')
  setMetaName('twitter:title', meta.twitterTitle || ogTitle)
  setMetaName('twitter:description', meta.twitterDescription || ogDesc)
  setMetaName('twitter:image', meta.twitterImage || ogImg)

  // JSON-LD structured data
  try {
    let scriptTag = document.querySelector('script[type="application/ld+json"]')
    if (!scriptTag) {
      scriptTag = document.createElement('script')
      scriptTag.setAttribute('type', 'application/ld+json')
      document.head.appendChild(scriptTag)
    }
    const schemas = generateJsonLd(cleanPath)
    scriptTag.textContent = JSON.stringify(schemas)
  } catch {
    // Silent catch
  }
}

function setMetaProperty(prop: string, content: string) {
  let tag = document.querySelector(`meta[property="${prop}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', prop)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setMetaName(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}
