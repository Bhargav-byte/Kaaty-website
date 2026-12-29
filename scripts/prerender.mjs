import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.resolve(rootDir, 'dist')

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run "npm run build" first.')
  process.exit(1)
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')

// Import route metadata and JSON-LD generator
const { ROUTE_METADATA, generateJsonLd } = await import('../src/lib/seo.ts')

// Static content snippets for key routes so search bots receive meaningful HTML
const ROUTE_CONTENT = {
  '/': {
    heading: 'The Complete Operating System For Modern Food Businesses',
    subheading:
      'Kaaty unifies POS billing, kitchen operations (KDS), QR ordering, kiosks, and business analytics into a single platform built for speed.',
    cta: 'Book a Free Demo',
  },
  '/pricing': {
    heading: 'Simple pricing that fits your outlet',
    subheading:
      'Choose KAATY Dash (₹299/mo), Flow (₹799/mo), or 360 (₹999/mo), or build a custom module stack. Prices are per outlet, per month, excluding taxes and hardware.',
    cta: 'Build Your Plan',
  },
  '/enterprise': {
    heading: 'KAATY Enterprise — Custom platform rollouts for growing food groups',
    subheading:
      'Multi-outlet and multi-brand management, centralized HQ dashboard, role-based permissions, audit history, custom APIs, dedicated onboarding, and priority support subject to an agreed support policy.',
    cta: 'Contact Enterprise Sales',
  },
  '/demo': {
    heading: 'See Kaaty in Action for Your Food Business',
    subheading:
      'A live, no-commitment walkthrough tailored to how you operate. Request a demo and our specialist team will reach out.',
    cta: 'Submit Demo Request',
  },
  '/book-demo': {
    heading: 'See Kaaty in Action for Your Food Business',
    subheading:
      'A live, no-commitment walkthrough tailored to how you operate. Request a demo and our specialist team will reach out.',
    cta: 'Submit Demo Request',
  },
  '/about': {
    heading: 'The Story Behind KAATY',
    subheading:
      'Discover the story behind KAATY by Benvora Groups Pvt. Ltd. Founded by Bhargav Pachikolla and Nishanth Mariyada, KAATY powers digital ordering, POS, KDS, and token displays for college canteens, food courts, and restaurants.',
    cta: 'Meet the Founders',
  },
  '/about-us': {
    heading: 'The Story Behind KAATY',
    subheading:
      'Discover the story behind KAATY by Benvora Groups Pvt. Ltd. Founded by Bhargav Pachikolla and Nishanth Mariyada, KAATY powers digital ordering, POS, KDS, and token displays for college canteens, food courts, and restaurants.',
    cta: 'Meet the Founders',
  },
  '/resources': {
    heading: 'Resources, Guides & Food-Tech Playbooks',
    subheading:
      'Discover real-world canteen case studies, peak-hour queue reduction strategies, and F&B operational playbooks.',
    cta: 'Read Journey',
  },
  '/solutions': {
    heading: 'Industry Solutions — Purpose-Built for Every Food Business Model',
    subheading:
      'From multi-station dining rooms to high-rush espresso bars, multi-brand cloud kitchens, and institutional dining halls — explore how Kaaty unifies operations.',
    cta: 'Explore All Solutions',
  },
  '/solutions/college-canteens': {
    heading: 'Kaaty for College Canteens — Campus Smart Food OS',
    subheading:
      'Conquer the 15-minute lecture break rush with zero queue chaos. Eliminate fake screenshot scams, enable cashless student wallets, and manage multi-stall dining.',
    cta: 'Book Canteen Demo',
  },
  '/solutions/restaurants': {
    heading: 'Kaaty for Restaurants — POS, Kitchen & Table Management',
    subheading:
      'Streamline dining operations with interactive table layouts, steward ordering, split bills, and multi-station KOT routing.',
    cta: 'Book Restaurant Demo',
  },
  '/solutions/cafes': {
    heading: 'Kaaty for Cafes & QSRs — Quick Service POS & Modifiers',
    subheading:
      'Fast counter ordering with beverage customization, barista display screens, and order pickup token alerts.',
    cta: 'Book Cafe Demo',
  },
  '/solutions/food-courts': {
    heading: 'Kaaty for Food Courts — Multi-Vendor Unified Command',
    subheading:
      'Run multi-brand food courts with independent stall terminals, centralized kiosks, automated tenant revenue settlements, and common token boards.',
    cta: 'Book Food Court Demo',
  },
  '/solutions/cloud-kitchens': {
    heading: 'Kaaty for Cloud Kitchens — Multi-Brand Kitchen Operations',
    subheading:
      'Operate multiple virtual brands from a single kitchen console. Station-based prep lines, packaging verification, and organized rider dispatch.',
    cta: 'Book Cloud Kitchen Demo',
  },
  '/solutions/hotels': {
    heading: 'Kaaty for Hotels — In-Room Dining & Multi-Outlet Operations',
    subheading:
      'Manage fine dining, pool bars, all-day cafes, banquets, and in-room QR dining with guest room charge postings from one platform.',
    cta: 'Book Hotel Demo',
  },
  '/solutions/bakeries': {
    heading: 'Kaaty for Bakeries — Piece & Weight Billing, Cake Advance Orders',
    subheading:
      'Hybrid counter billing by piece or weight, digital advance cake booking calendar, and fresh daily batch production tracking.',
    cta: 'Book Bakery Demo',
  },
  '/solutions/ice-cream-parlours': {
    heading: 'Kaaty for Ice Cream Parlours — Speedy Scoop POS & Kiosks',
    subheading:
      'Visual scoop and topping modifier builder, live tub stockout toggles, and self-service dessert kiosks for peak evening rushes.',
    cta: 'Book Parlour Demo',
  },
  '/solutions/white-label': {
    heading: 'Your Brand. Powered by KAATY’s End-to-End Engine.',
    subheading:
      'Launch your own branded mobile ordering app, QR menu, POS billing, KDS, and digital token system—tailored for restaurants, hotels, resorts, and multi-outlet food chains.',
    cta: 'Book a Custom Demo',
  },
  '/products/pos': {
    heading: 'Kaaty POS — Lightning-Fast Billing Engine for Peak Hours',
    subheading:
      'Three-tap order entry, offline continuity, and split-second thermal printing designed for 500+ orders per hour.',
    cta: 'Explore POS',
  },
  '/products/kds': {
    heading: 'Kaaty KDS — Visual Kitchen Display System',
    subheading:
      'Zero paper lost, color-coded prep timers, station routing, and live bump bars to keep kitchen stations aligned.',
    cta: 'Explore KDS',
  },
  '/products/mobile-app': {
    heading: 'Kaaty Mobile App — Your Food Business, Right in Your Customers’ Hands',
    subheading:
      'Give customers a convenient way to explore your menu, place orders and follow their order status through a branded Kaaty mobile experience.',
    cta: 'Book a Free Demo',
  },
  '/products/qr-ordering': {
    heading: 'Kaaty QR Ordering — Scan. Order. Enjoy.',
    subheading:
      'Let guests order from their table with a simple scan — fewer steps between choosing a meal and placing an order.',
    cta: 'Book a Free Demo',
  },
  '/products/business-app': {
    heading: 'Kaaty Business App — Your Business. In Your Hands.',
    subheading:
      'Stay connected to your food business wherever you are. Monitor performance, track settlements, manage menu and stock, and keep an eye on your operations — all from the Kaaty Business App.',
    cta: 'Book a Free Demo',
  },
  '/products/business': {
    heading: 'Kaaty Business App — Your Business. In Your Hands.',
    subheading:
      'Stay connected to your food business wherever you are. Monitor performance, track settlements, manage menu and stock, and keep an eye on your operations — all from the Kaaty Business App.',
    cta: 'Book a Free Demo',
  },
  '/integrations/easebuzz': {
    heading: 'Easebuzz Integration — Payment Gateway & Split Settlements for Kaaty',
    subheading:
      'Automate dynamic UPI QR codes, instant split settlements, and T+1 vendor bank payouts with Easebuzz and Kaaty POS.',
    cta: 'Explore Easebuzz Integration',
  },
  '/integrations/razorpay': {
    heading: 'Razorpay Integration — Cards, NetBanking & UPI for Kaaty',
    subheading:
      'Accept credit cards, debit cards, net banking, and UPI payments seamlessly at counter and mobile checkout with Kaaty and Razorpay.',
    cta: 'Explore Razorpay Integration',
  },
  '/integrations/phonepe': {
    heading: 'PhonePe Integration — Zero-Friction UPI Intent & Instant Audio Confirmation',
    subheading:
      'Eliminate fake payment screenshots and counter delays with dynamic UPI QR and real-time payment confirmation powered by PhonePe and Kaaty.',
    cta: 'Explore PhonePe Integration',
  },
  '/integrations/pine-labs': {
    heading: 'Pine Labs Integration — PAX A910S All-in-One Payment & KOT Terminal',
    subheading:
      'Sync billing totals directly to Pine Labs Android smart terminals for contactless tap, chip card, and instant thermal KOT printing.',
    cta: 'Explore Pine Labs Integration',
  },
  '/integrations/smart-token-boards': {
    heading: 'Smart Token Board Integration — Android TV & Google Cast Display Sync',
    subheading:
      'Turn standard smart TVs and monitors into live food readiness displays with millisecond token sync from Kaaty KDS.',
    cta: 'Explore Token Board Integration',
  },
  '/integrations/self-order-kiosks': {
    heading: 'Self-Order Kiosks Integration — Queue-Busting Interactive Terminals',
    subheading:
      'Empower guests to browse visual menus, customize items, and pay via UPI or card without waiting in counter lines.',
    cta: 'Explore Self-Order Kiosks',
  },
  '/integrations/whatsapp-automation': {
    heading: 'WhatsApp Automation Integration — Automated Order Alerts & Digital Bills',
    subheading:
      'Keep customers updated with real-time pickup alerts, digital PDF receipts, and order progress directly on WhatsApp with 98% open rates.',
    cta: 'Explore WhatsApp Automation',
  },
  '/integrations/swiggy-zomato': {
    heading: 'Swiggy & Zomato Integration — Unified Multi-Channel Aggregator Sync',
    subheading:
      'Manage Swiggy and Zomato online orders from a single screen. Synchronize menus, auto-route tickets to kitchen displays, and automate stockouts.',
    cta: 'Explore Swiggy & Zomato Integration',
  },
  '/integrations/swiggy': {
    heading: 'Swiggy Integration — Two-Way Menu & Order Sync for Kaaty',
    subheading:
      'Receive Swiggy orders directly in your Kaaty KDS with automated stock marking and rider arrival alerts.',
    cta: 'Explore Swiggy Integration',
  },
  '/integrations/zomato': {
    heading: 'Zomato Integration — Direct KDS Order Sync for Kaaty',
    subheading:
      'Auto-accept Zomato online orders into kitchen tickets without juggling multiple tablets.',
    cta: 'Explore Zomato Integration',
  },
  '/integrations/ondc': {
    heading: 'ONDC Network Integration — Open Digital Commerce Ordering',
    subheading:
      'List your outlet catalog across buyer apps on the Open Network for Digital Commerce with zero middleman commissions.',
    cta: 'Explore ONDC Integration',
  },
}

let generatedCount = 0

for (const [route, meta] of Object.entries(ROUTE_METADATA)) {
  if (route === '/') continue // already dist/index.html

  let html = templateHtml

  // 1. Update Title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)

  // 2. Update Meta Description
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="description" content="${meta.description}" />`,
  )

  // 3. Update Canonical URL
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/,
    `<link rel="canonical" href="${meta.canonical}" />`,
  )

  // Inject robots & keywords if present
  if (meta.robots) {
    if (html.includes('<meta name="robots"')) {
      html = html.replace(
        /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/,
        `<meta name="robots" content="${meta.robots}" />`,
      )
    } else {
      html = html.replace('</head>', `  <meta name="robots" content="${meta.robots}" />\n</head>`)
    }
  }

  if (meta.keywords) {
    if (html.includes('<meta name="keywords"')) {
      html = html.replace(
        /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/,
        `<meta name="keywords" content="${meta.keywords}" />`,
      )
    } else {
      html = html.replace(
        '</head>',
        `  <meta name="keywords" content="${meta.keywords}" />\n</head>`,
      )
    }
  }

  // 4. Update Open Graph tags
  const ogTitle = meta.ogTitle || meta.title
  const ogDesc = meta.ogDescription || meta.description
  const ogImg = meta.ogImage || 'https://www.kaaty.co.in/logo.jpg'
  const ogUrl = meta.ogUrl || meta.canonical
  const ogType = meta.ogType || 'website'
  const ogSiteName = meta.ogSiteName || 'KAATY'

  if (html.includes('<meta property="og:type"')) {
    html = html.replace(
      /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta property="og:type" content="${ogType}" />`,
    )
  } else {
    html = html.replace(
      '</head>',
      `  <meta property="og:type" content="${ogType}" />\n</head>`,
    )
  }

  if (html.includes('<meta property="og:site_name"')) {
    html = html.replace(
      /<meta\s+property="og:site_name"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta property="og:site_name" content="${ogSiteName}" />`,
    )
  } else {
    html = html.replace(
      '</head>',
      `  <meta property="og:site_name" content="${ogSiteName}" />\n</head>`,
    )
  }

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:title" content="${ogTitle}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:url" content="${ogUrl}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:description" content="${ogDesc}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:image" content="${ogImg}" />`,
  )

  // 5. Update Twitter Card tags
  const twitterCard = meta.twitterCard || 'summary_large_image'
  const twitterTitle = meta.twitterTitle || ogTitle
  const twitterDesc = meta.twitterDescription || ogDesc
  const twitterImg = meta.twitterImage || ogImg

  if (html.includes('<meta name="twitter:card"')) {
    html = html.replace(
      /<meta\s+name="twitter:card"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta name="twitter:card" content="${twitterCard}" />`,
    )
  } else {
    html = html.replace(
      '</head>',
      `  <meta name="twitter:card" content="${twitterCard}" />\n</head>`,
    )
  }

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:title" content="${twitterTitle}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:description" content="${twitterDesc}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:image" content="${twitterImg}" />`,
  )

  // 6. Inject JSON-LD Schema
  const schemas = generateJsonLd(route)
  const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(schemas)}</script>`
  html = html.replace('</head>', `  ${jsonLdTag}\n</head>`)

  // 7. Inject crawlable semantic fallback markup inside #root
  const content = ROUTE_CONTENT[route]
  if (content) {
    const prerenderMarkup = `
      <div class="prerender-shell" style="padding: 100px 24px; max-width: 1000px; margin: 0 auto; font-family: sans-serif;">
        <h1 style="font-size: 2.5rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">${content.heading}</h1>
        <p style="font-size: 1.2rem; color: #475569; line-height: 1.6; margin-bottom: 2rem;">${content.subheading}</p>
        <a href="/demo" style="display: inline-block; background: #ff6b00; color: #fff; padding: 12px 24px; border-radius: 12px; font-weight: 700; text-decoration: none;">${content.cta}</a>
      </div>`
    html = html.replace('<div id="root"></div>', `<div id="root">${prerenderMarkup}</div>`)
  }

  // Determine output path e.g. /solutions -> dist/solutions/index.html
  const relativeSubPath = route.startsWith('/') ? route.slice(1) : route
  const targetDir = path.join(distDir, relativeSubPath)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')
  generatedCount++
}

// Generate redirect stubs for legacy thermal printer routes to /products/pos#hardware
const thermalRedirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting to Kaaty POS Hardware Compatibility...</title>
  <meta http-equiv="refresh" content="0; url=/products/pos#hardware">
  <link rel="canonical" href="https://www.kaaty.co.in/products/pos">
</head>
<body>
  <p>Redirecting to <a href="/products/pos#hardware">Kaaty POS Hardware Compatibility</a>...</p>
  <script>window.location.replace('/products/pos#hardware');</script>
</body>
</html>`

for (const redirPath of ['integrations/thermal-printers', 'integrations/thermal-printer']) {
  const targetDir = path.join(distDir, redirPath)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), thermalRedirectHtml, 'utf8')
}

console.log(`Prerender complete: Generated ${generatedCount} static crawlable HTML pages.`)
