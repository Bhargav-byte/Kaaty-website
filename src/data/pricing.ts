export type ModuleId = 'pos' | 'kds' | 'qr' | 'display' | 'serve' | 'kiosk'
export type SelfServePlanId = 'dash' | 'flow' | '360'
export type PlanId = SelfServePlanId | 'enterprise'
export type MatchedPlanId = SelfServePlanId | 'custom' | null

export type PricingModule = {
  id: ModuleId
  name: string
  shortName: string
  monthlyPrice: number
  icon: string
  tagline: string
  description: string
  badge?: string
  productHref?: string
}

export type PricingPlan = {
  id: SelfServePlanId
  name: string
  shortName: string
  tagline: string
  monthlyPrice: number
  modules: ModuleId[]
  recommended?: boolean
  badge?: string
  idealFor: string
  highlights: string[]
  ctaLabel: string
}

export type EnterpriseCapability = {
  icon: string
  title: string
  description: string
}

export type BundleHint = {
  targetPlanId: 'flow' | '360'
  targetPlanName: string
  targetPrice: number
  missingModules: ModuleId[]
  lowerBy: number
}

export type PricingCalculation = {
  selectedModules: ModuleId[]
  moduleDetails: PricingModule[]
  subtotal: number
  monthlyTotal: number
  savings: number
  savingsPercent: number
  matchedPlan: MatchedPlanId
  planLabel: string
  pricingRuleNote: string
  bundleHint: BundleHint | null
}

export type ParsedPricingEnquiry = {
  hasPricingContext: boolean
  calculation: PricingCalculation | null
  ignoredInvalidParams: boolean
  sourceParam: string | null
}

export const MODULE_ORDER: readonly ModuleId[] = [
  'pos',
  'kds',
  'qr',
  'display',
  'serve',
  'kiosk',
] as const

export const PRICING_MODULES: readonly PricingModule[] = [
  {
    id: 'pos',
    name: 'KAATY POS',
    shortName: 'POS',
    monthlyPrice: 299,
    icon: 'monitor',
    tagline: 'Billing & counter engine',
    description:
      'Offline-ready counter billing, KOT printing, UPI verification, and day-end reports.',
    badge: 'Core',
    productHref: '/products/pos',
  },
  {
    id: 'kds',
    name: 'KAATY KDS',
    shortName: 'KDS',
    monthlyPrice: 199,
    icon: 'chef-hat',
    tagline: 'Kitchen display system',
    description: 'Station-wise digital KOT routing, prep timers, and single-tap bump controls.',
    badge: 'In Flow',
    productHref: '/products/kds',
  },
  {
    id: 'qr',
    name: 'KAATY QR',
    shortName: 'QR',
    monthlyPrice: 199,
    icon: 'qr-code',
    tagline: 'Table & counter QR ordering',
    description: 'Scan-to-order digital menu with direct browser checkout and zero app install.',
    badge: 'In Flow',
    productHref: '/products/qr-ordering',
  },
  {
    id: 'display',
    name: 'KAATY Display',
    shortName: 'Display',
    monthlyPrice: 99,
    icon: 'tv',
    tagline: 'Smart token board',
    description: 'Live Preparing vs. Ready pickup screen for Android TVs and counter monitors.',
    badge: 'In Flow',
    productHref: '/products/token-board',
  },
  {
    id: 'serve',
    name: 'KAATY Serve (Waiter App)',
    shortName: 'Serve',
    monthlyPrice: 149,
    icon: 'concierge-bell',
    tagline: 'Handheld captain ordering',
    description:
      'Take tableside orders, manage running tabs, and fire KOTs straight from smartphones.',
    badge: 'In Flow',
  },
  {
    id: 'kiosk',
    name: 'KAATY Kiosk',
    shortName: 'Kiosk',
    monthlyPrice: 299,
    icon: 'touchpad',
    tagline: 'Self-ordering terminal',
    description: 'Interactive touchscreen ordering to reduce counter queues during peak rushes.',
    badge: 'In 360',
    productHref: '/products/kiosk',
  },
] as const

export const PRICING_MODULE_MAP: Record<ModuleId, PricingModule> = PRICING_MODULES.reduce(
  (acc, mod) => {
    acc[mod.id] = mod
    return acc
  },
  {} as Record<ModuleId, PricingModule>,
)

export const FLOW_MODULES: readonly ModuleId[] = ['pos', 'kds', 'qr', 'display', 'serve'] as const
export const ALL_MODULES: readonly ModuleId[] = [
  'pos',
  'kds',
  'qr',
  'display',
  'serve',
  'kiosk',
] as const

export const BUNDLE_PRICES = {
  dash: 299,
  flow: 799,
  '360': 999,
} as const

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'dash',
    name: 'KAATY Dash',
    shortName: 'Dash',
    tagline: 'Fast, reliable POS billing to get your outlet running digitally.',
    monthlyPrice: BUNDLE_PRICES.dash,
    modules: ['pos'],
    idealFor: 'Single-counter stalls, bakeries & quick-service outlets',
    highlights: [
      'KAATY POS billing & KOT engine',
      'Offline-ready counter operations',
      'Add any extra module anytime',
    ],
    ctaLabel: 'Select Dash',
  },
  {
    id: 'flow',
    name: 'KAATY Flow',
    shortName: 'Flow',
    tagline: 'Connected front-of-house and kitchen workflow for busy outlets.',
    monthlyPrice: BUNDLE_PRICES.flow,
    modules: [...FLOW_MODULES],
    recommended: true,
    badge: 'Recommended',
    idealFor: 'Restaurants, cafes, canteens & high-volume dining',
    highlights: [
      'Includes POS, KDS, QR, Display & Serve',
      'Saves ₹146/month vs individual modules',
      'Add Kiosk anytime to unlock 360',
    ],
    ctaLabel: 'Select Flow',
  },
  {
    id: '360',
    name: 'KAATY 360',
    shortName: '360',
    tagline: 'All six KAATY modules in one complete outlet bundle.',
    monthlyPrice: BUNDLE_PRICES['360'],
    modules: [...ALL_MODULES],
    badge: 'Best value bundle',
    idealFor: 'Food courts, campuses & peak-rush self-service venues',
    highlights: [
      'Includes all 6 modules including Kiosk',
      'Saves ₹245/month vs individual modules',
      'Single predictable monthly rate per outlet',
    ],
    ctaLabel: 'Select 360',
  },
] as const

export const ENTERPRISE_CAPABILITIES: readonly EnterpriseCapability[] = [
  {
    icon: 'building-2',
    title: 'Multi-outlet management',
    description:
      'Centralized configuration for menus, pricing rules, and outlet controls across locations.',
  },
  {
    icon: 'layers',
    title: 'Multi-brand management',
    description:
      'Operate multiple brands, concepts, or virtual storefronts under one organizational setup.',
  },
  {
    icon: 'layout-dashboard',
    title: 'Centralized headquarters dashboard',
    description:
      'Consolidated operational view designed for leadership and regional operations teams.',
  },
  {
    icon: 'bar-chart-3',
    title: 'Advanced analytics and reporting',
    description: 'Custom reporting cuts for outlet comparisons, sales mix, and peak-hour trends.',
  },
  {
    icon: 'lock',
    title: 'Role-based permissions',
    description:
      'Scoped access controls aligned to HQ managers, outlet leads, cashiers, and kitchen staff.',
  },
  {
    icon: 'file-text',
    title: 'Audit history',
    description:
      'Traceable operational change logs to support accountability across teams and shifts.',
  },
  {
    icon: 'code',
    title: 'Custom APIs and integrations',
    description:
      'Tailored integrations with ERP, accounting, payment, or campus systems, scoped per rollout.',
  },
  {
    icon: 'settings-2',
    title: 'Custom implementation and onboarding',
    description:
      'Structured rollout planning, menu migration, hardware readiness, and staff enablement.',
  },
  {
    icon: 'user-round',
    title: 'Dedicated account management',
    description:
      'A named point of contact coordinating onboarding, reviews, and multi-outlet expansion.',
  },
  {
    icon: 'headphones',
    title: 'Priority support',
    description:
      'Priority support handling, subject to an agreed support policy defined in your contract.',
  },
] as const

export const BILLING_NOTES = [
  {
    icon: 'receipt-text',
    title: 'Taxes excluded',
    description:
      'All displayed prices exclude applicable taxes (such as GST), invoiced as per prevailing rates.',
  },
  {
    icon: 'monitor',
    title: 'Hardware excluded',
    description:
      'POS terminals, printers, tablets, smart TVs, and kiosk hardware are quoted separately or BYO.',
  },
  {
    icon: 'settings-2',
    title: 'Optional services',
    description:
      'Custom integrations, white-label apps, or on-site setup services carry separate one-time charges.',
  },
] as const

export const PRICING_FAQS = [
  {
    q: 'Are prices per outlet or for my whole business?',
    a: 'All self-serve prices shown on this page are per outlet, per month, excluding applicable taxes and hardware. Multi-outlet groups can contact Enterprise Sales for custom commercial terms.',
  },
  {
    q: 'Can I start with KAATY Dash and add modules later?',
    a: 'Yes. Start with KAATY POS at ₹299/month and toggle on KDS, QR, Display, Serve, or Kiosk whenever you need them. If your selection matches Flow or all six modules, bundle pricing applies automatically.',
  },
  {
    q: 'How is a custom module combination priced?',
    a: 'If your selection is POS only, the price is ₹299/month. Exact Flow (POS + KDS + QR + Display + Serve) is ₹799/month, and all six modules are ₹999/month. Every other combination is simply the sum of the selected module prices—we never force you onto a larger plan when a custom mix costs less.',
  },
  {
    q: 'Is there any online checkout or lock-in on this page?',
    a: 'No. This configurator helps you estimate your monthly software spend and share your exact module selection with our team. We confirm requirements, taxes, hardware compatibility, and onboarding before billing begins.',
  },
  {
    q: 'What is included in KAATY Enterprise?',
    a: 'Enterprise is scoped per organization without a fixed public rate. It is designed for multi-outlet chains, hotels, food courts, and campuses needing centralized controls, custom integrations, tailored onboarding, and priority support subject to an agreed support policy.',
  },
] as const

export function isModuleId(value: string): value is ModuleId {
  return (MODULE_ORDER as readonly string[]).includes(value)
}

export function normalizeModuleSelection(ids: readonly string[]): ModuleId[] {
  const unique = new Set<ModuleId>()
  for (const id of ids) {
    if (isModuleId(id)) {
      unique.add(id)
    }
  }
  return MODULE_ORDER.filter((id) => unique.has(id))
}

function matchesExactSet(selected: readonly ModuleId[], target: readonly ModuleId[]): boolean {
  if (selected.length !== target.length) return false
  const targetSet = new Set(target)
  return selected.every((id) => targetSet.has(id))
}

function isSubset(selected: readonly ModuleId[], target: readonly ModuleId[]): boolean {
  const targetSet = new Set(target)
  return selected.every((id) => targetSet.has(id))
}

/**
 * Centralized, pure pricing calculator.
 *
 * Pricing rules:
 * - POS only: ₹299/month
 * - Flow exact combination (POS + KDS + QR + Display + Serve): ₹799/month
 * - All six modules (KAATY 360): ₹999/month
 * - Other combinations: exact sum of selected module prices
 */
export function calculatePricing(inputIds: readonly ModuleId[]): PricingCalculation {
  const selectedModules = normalizeModuleSelection(inputIds)
  const moduleDetails = selectedModules.map((id) => PRICING_MODULE_MAP[id])
  const subtotal = moduleDetails.reduce((sum, mod) => sum + mod.monthlyPrice, 0)

  if (selectedModules.length === 0) {
    return {
      selectedModules,
      moduleDetails,
      subtotal: 0,
      monthlyTotal: 0,
      savings: 0,
      savingsPercent: 0,
      matchedPlan: null,
      planLabel: 'No modules selected',
      pricingRuleNote: 'Choose a ready-made plan or toggle individual modules to estimate cost.',
      bundleHint: null,
    }
  }

  if (matchesExactSet(selectedModules, ['pos'])) {
    return {
      selectedModules,
      moduleDetails,
      subtotal,
      monthlyTotal: BUNDLE_PRICES.dash,
      savings: 0,
      savingsPercent: 0,
      matchedPlan: 'dash',
      planLabel: 'KAATY Dash',
      pricingRuleNote: 'Single core module plan — add optional modules anytime.',
      bundleHint: null,
    }
  }

  if (matchesExactSet(selectedModules, FLOW_MODULES)) {
    const savings = Math.max(0, subtotal - BUNDLE_PRICES.flow)
    return {
      selectedModules,
      moduleDetails,
      subtotal,
      monthlyTotal: BUNDLE_PRICES.flow,
      savings,
      savingsPercent: subtotal > 0 ? Math.round((savings / subtotal) * 100) : 0,
      matchedPlan: 'flow',
      planLabel: 'KAATY Flow',
      pricingRuleNote: 'Flow bundle automatically applied (POS + KDS + QR + Display + Serve).',
      bundleHint: null,
    }
  }

  if (matchesExactSet(selectedModules, ALL_MODULES)) {
    const savings = Math.max(0, subtotal - BUNDLE_PRICES['360'])
    return {
      selectedModules,
      moduleDetails,
      subtotal,
      monthlyTotal: BUNDLE_PRICES['360'],
      savings,
      savingsPercent: subtotal > 0 ? Math.round((savings / subtotal) * 100) : 0,
      matchedPlan: '360',
      planLabel: 'KAATY 360',
      pricingRuleNote: '360 bundle automatically applied (all six modules included).',
      bundleHint: null,
    }
  }

  // Non-forcing helpful hint ONLY when adding missing module(s) actually lowers the total.
  let bundleHint: BundleHint | null = null
  if (isSubset(selectedModules, FLOW_MODULES) && subtotal > BUNDLE_PRICES.flow) {
    const missingModules = FLOW_MODULES.filter((id) => !selectedModules.includes(id))
    bundleHint = {
      targetPlanId: 'flow',
      targetPlanName: 'KAATY Flow',
      targetPrice: BUNDLE_PRICES.flow,
      missingModules,
      lowerBy: subtotal - BUNDLE_PRICES.flow,
    }
  } else if (subtotal > BUNDLE_PRICES['360']) {
    const missingModules = ALL_MODULES.filter((id) => !selectedModules.includes(id))
    bundleHint = {
      targetPlanId: '360',
      targetPlanName: 'KAATY 360',
      targetPrice: BUNDLE_PRICES['360'],
      missingModules,
      lowerBy: subtotal - BUNDLE_PRICES['360'],
    }
  }

  return {
    selectedModules,
    moduleDetails,
    subtotal,
    monthlyTotal: subtotal,
    savings: 0,
    savingsPercent: 0,
    matchedPlan: 'custom',
    planLabel: 'Custom Plan',
    pricingRuleNote: 'Exact sum of your selected modules — no forced bundle upgrade.',
    bundleHint,
  }
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getPlanModules(planId: SelfServePlanId): ModuleId[] {
  const plan = PRICING_PLANS.find((p) => p.id === planId)
  return plan ? [...plan.modules] : []
}

export function serializePricingEnquiryUrl(
  selectedIds: readonly ModuleId[],
  source = 'pricing_configurator',
): string {
  const calc = calculatePricing(selectedIds)
  if (calc.selectedModules.length === 0) {
    return `/demo?source=${encodeURIComponent(source)}`
  }
  const params = new URLSearchParams()
  params.set('source', source)
  if (calc.matchedPlan) {
    params.set('plan', calc.matchedPlan)
  }
  params.set('modules', calc.selectedModules.join(','))
  params.set('total', String(calc.monthlyTotal))
  if (calc.savings > 0) {
    params.set('savings', String(calc.savings))
  }
  return `/demo?${params.toString()}`
}

export function parsePricingEnquiryParams(search: string): ParsedPricingEnquiry {
  if (!search) {
    return {
      hasPricingContext: false,
      calculation: null,
      ignoredInvalidParams: false,
      sourceParam: null,
    }
  }

  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`)
  const sourceParam = params.get('source')
  const modulesRaw = params.get('modules')
  const planRaw = params.get('plan')?.toLowerCase() || null

  if (modulesRaw !== null) {
    const tokens = modulesRaw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
    const valid = normalizeModuleSelection(tokens)
    const ignoredInvalidParams = tokens.some((t) => !isModuleId(t))

    if (valid.length === 0) {
      return {
        hasPricingContext: false,
        calculation: null,
        ignoredInvalidParams: tokens.length > 0,
        sourceParam,
      }
    }

    return {
      hasPricingContext: true,
      calculation: calculatePricing(valid),
      ignoredInvalidParams,
      sourceParam,
    }
  }

  if (planRaw === 'dash' || planRaw === 'flow' || planRaw === '360') {
    return {
      hasPricingContext: true,
      calculation: calculatePricing(getPlanModules(planRaw)),
      ignoredInvalidParams: false,
      sourceParam,
    }
  }

  return {
    hasPricingContext: false,
    calculation: null,
    ignoredInvalidParams: false,
    sourceParam,
  }
}

export function formatPricingSummaryForMessage(calc: PricingCalculation): string {
  const moduleList = calc.moduleDetails
    .map((m) => `${m.name} (${formatINR(m.monthlyPrice)}/mo)`)
    .join(', ')
  const parts = [
    `[Pricing Configuration]`,
    `Plan: ${calc.planLabel}`,
    `Selected Modules: ${moduleList}`,
  ]
  if (calc.savings > 0) {
    parts.push(`A-la-carte Subtotal: ${formatINR(calc.subtotal)}/outlet/mo`)
    parts.push(`Bundle Savings: -${formatINR(calc.savings)}/outlet/mo`)
  }
  parts.push(
    `Estimated Software Total: ${formatINR(calc.monthlyTotal)}/outlet/mo (excl. taxes & hardware)`,
  )
  return parts.join('\n')
}
