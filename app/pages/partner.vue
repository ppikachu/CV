<script setup lang="ts">
import type { AccordionItem, ButtonProps, PricingPlanProps } from '@nuxt/ui'

const { t, locale } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()

const siteUrl = computed(() => (runtimeConfig.public.HOST || 'https://toyos.ar').replace(/\/$/, ''))
const ogImageUrl = computed(() => `${siteUrl.value}${runtimeConfig.public.OG_IMAGE}`)

const mailtoHref = (subject: string) =>
	`mailto:ppikachu@gmail.com?subject=${encodeURIComponent(subject)}`

const heroLinks = computed<ButtonProps[]>(() => [
	{
		label: t('cta_primary'),
		to: mailtoHref(t('mail_subject_intro')),
		icon: 'i-pixelarticons-mail',
		color: 'primary',
		variant: 'solid',
		size: 'lg'
	},
	{
		label: t('cta_secondary'),
		to: '#plans',
		icon: 'i-pixelarticons-arrow-right',
		trailing: true,
		color: 'neutral',
		variant: 'outline',
		size: 'lg'
	}
])

const plans = computed<PricingPlanProps[]>(() => [
	{
		title: t('plan_fractional_title'),
		description: t('plan_fractional_desc'),
		badge: {
			label: t('plan_fractional_badge'),
			color: 'primary',
			variant: 'subtle'
		},
		price: t('plan_fractional_price'),
		billingCycle: t('plan_fractional_cycle'),
		billingPeriod: t('plan_fractional_period'),
		tagline: t('plan_fractional_tagline'),
		terms: t('plan_fractional_terms'),
		variant: 'soft',
		highlight: true,
		features: [
			{ title: t('plan_fractional_f1'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_fractional_f2'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_fractional_f3'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_fractional_f4'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_fractional_f5'), icon: 'i-pixelarticons-check' }
		],
		button: {
			label: t('plan_fractional_cta'),
			to: mailtoHref(t('mail_subject_fractional')),
			color: 'primary',
			variant: 'solid',
			size: 'lg',
			block: true
		}
	},
	{
		title: t('plan_sprint_title'),
		description: t('plan_sprint_desc'),
		price: t('plan_sprint_price'),
		billingCycle: t('plan_sprint_cycle'),
		billingPeriod: t('plan_sprint_period'),
		tagline: t('plan_sprint_tagline'),
		terms: t('plan_sprint_terms'),
		variant: 'outline',
		features: [
			{ title: t('plan_sprint_f1'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_sprint_f2'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_sprint_f3'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_sprint_f4'), icon: 'i-pixelarticons-check' }
		],
		button: {
			label: t('plan_sprint_cta'),
			to: mailtoHref(t('mail_subject_sprint')),
			color: 'neutral',
			variant: 'outline',
			size: 'lg',
			block: true
		}
	},
	{
		title: t('plan_care_title'),
		description: t('plan_care_desc'),
		price: t('plan_care_price'),
		billingCycle: t('plan_care_cycle'),
		billingPeriod: t('plan_care_period'),
		tagline: t('plan_care_tagline'),
		terms: t('plan_care_terms'),
		variant: 'outline',
		features: [
			{ title: t('plan_care_f1'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_care_f2'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_care_f3'), icon: 'i-pixelarticons-check' },
			{ title: t('plan_care_f4'), icon: 'i-pixelarticons-check' }
		],
		button: {
			label: t('plan_care_cta'),
			to: mailtoHref(t('mail_subject_care')),
			color: 'neutral',
			variant: 'outline',
			size: 'lg',
			block: true
		}
	}
])

const workflowPillars = computed(() => [
	{
		title: t('pillar_1_title'),
		description: t('pillar_1_desc'),
		icon: 'i-pixelarticons-clock'
	},
	{
		title: t('pillar_2_title'),
		description: t('pillar_2_desc'),
		icon: 'i-pixelarticons-code'
	},
	{
		title: t('pillar_3_title'),
		description: t('pillar_3_desc'),
		icon: 'i-pixelarticons-robot'
	},
	{
		title: t('pillar_4_title'),
		description: t('pillar_4_desc'),
		icon: 'i-pixelarticons-globe'
	}
])

const proofCases = computed(() => [
	{
		title: 'Kinoto',
		description: t('proof_kinoto_desc'),
		icon: 'i-pixelarticons-briefcase-check',
		to: localePath('/proyecto/kinoto')
	},
	{
		title: 'Luz Negra · 3D',
		description: t('proof_luznegra_desc'),
		icon: 'i-pixelarticons-sparkle',
		to: localePath('/proyecto/luznegra-web')
	},
	{
		title: 'Sanders · GLSL',
		description: t('proof_sanders_desc'),
		icon: 'i-pixelarticons-layout',
		to: localePath('/proyecto/sanders-web')
	}
])

const partnerFaqs = computed<AccordionItem[]>(() => [
	{ label: t('faq_1_q'), content: t('faq_1_a') },
	{ label: t('faq_2_q'), content: t('faq_2_a') },
	{ label: t('faq_3_q'), content: t('faq_3_a') },
	{ label: t('faq_4_q'), content: t('faq_4_a') }
])

const ctaLinks = computed<ButtonProps[]>(() => [
	{
		label: 'ppikachu@gmail.com',
		to: mailtoHref(t('mail_subject_intro')),
		icon: 'i-pixelarticons-mail',
		color: 'primary',
		variant: 'solid',
		size: 'lg'
	},
	{
		label: t('cta_back'),
		to: localePath('/'),
		icon: 'i-pixelarticons-arrow-left',
		color: 'neutral',
		variant: 'outline',
		size: 'lg'
	}
])

const pageTitle = computed(() => `${t('seo_title')} · ${runtimeConfig.public.NAME}`)
const pageDescription = computed(() => t('seo_desc'))

useSeoMeta({
	title: pageTitle,
	description: pageDescription,
	ogTitle: pageTitle,
	ogDescription: pageDescription,
	ogImage: ogImageUrl,
	ogUrl: computed(() => `${siteUrl.value}${route.path}`),
	twitterTitle: pageTitle,
	twitterDescription: pageDescription,
	twitterImage: ogImageUrl,
	twitterCard: 'summary_large_image'
})

const serviceSchema = computed(() => ({
	'@context': 'https://schema.org',
	'@type': 'Service',
	'name': t('seo_title'),
	'description': t('seo_desc'),
	'url': `${siteUrl.value}${route.path}`,
	'provider': {
		'@type': 'Person',
		'name': 'Santiago Toyos',
		'url': siteUrl.value
	},
	'areaServed': 'Worldwide',
	'inLanguage': locale.value === 'en' ? 'en-US' : 'es-AR'
}))

useHead({
	script: [
		{
			type: 'application/ld+json',
			innerHTML: () => JSON.stringify(serviceSchema.value)
		}
	]
})
</script>

<template>
	<div class="not-prose space-y-12 pb-12">
		<UPageHeader
			:headline="t('hero_headline')"
			:title="t('hero_title')"
			:description="t('hero_desc')"
			:links="heroLinks"
			:ui="{
				root: 'border-b-0 pt-10 pb-2',
				headline: 'font-mono uppercase text-xs tracking-wider text-primary',
				title: 'font-heading font-extrabold tracking-tight text-primary text-4xl sm:text-5xl',
				description: 'text-lg text-default max-w-2xl'
			}"
		/>

		<section id="plans">
			<UPageFeature
				:title="t('plans_title')"
				:description="t('plans_desc')"
				:ui="{
					root: 'mt-8'
				}"
			/>

			<UPricingPlans
				:plans="plans"
				orientation="vertical"
			/>
		</section>

		<section id="how-it-works">
			<UPageFeature
				:title="t('workflow_title')"
				:description="t('workflow_desc')"
			/>

			<UPageGrid
				:ui="{
					base: 'sm:grid-cols-2 lg:grid-cols-2 gap-4'
				}"
			>
				<UPageCard
					v-for="pillar in workflowPillars"
					:key="pillar.title"
					:title="pillar.title"
					:description="pillar.description"
					:icon="pillar.icon"
					variant="soft"
					spotlight
					:ui="{
						leadingIcon: 'size-6 text-primary',
						title: 'font-heading font-extrabold text-lg text-primary',
						description: 'text-sm leading-relaxed'
					}"
				/>
			</UPageGrid>
		</section>

		<section id="proof">
			<UPageFeature
				:title="t('proof_title')"
				:description="t('proof_desc')"
			/>

			<UPageGrid>
				<UPageCard
					v-for="item in proofCases"
					:key="item.title"
					:title="item.title"
					:description="item.description"
					:icon="item.icon"
					:to="item.to"
					variant="outline"
					spotlight
					:ui="{
						leadingIcon: 'size-6 text-primary',
						title: 'font-heading font-extrabold text-lg text-primary',
						description: 'text-sm leading-relaxed'
					}"
				/>
			</UPageGrid>
		</section>

		<section id="partner-faqs">
			<UPageFeature
				:title="t('faqs_title')"
				:description="t('faqs_desc')"
			/>

			<ClientOnly>
				<UAccordion
					:items="partnerFaqs"
					trailing-icon="i-pixelarticons-chevron-right"
					:ui="{
						trigger: 'text-primary',
						body: 'leading-relaxed',
						trailingIcon: 'size-6 transition-transform duration-200 group-data-[state=open]:rotate-90'
					}"
				/>
			</ClientOnly>
		</section>

		<UPageCTA
			:title="t('cta_title')"
			:description="t('cta_desc')"
			:links="ctaLinks"
			variant="subtle"
			:ui="{
				title: 'font-heading font-extrabold text-primary',
				description: 'text-default'
			}"
		/>

		<USeparator />

		<SiteFooter />
	</div>
</template>

<i18n lang="json">
{
	"es": {
		"seo_title": "Partner Fractional · Design Engineer & Creative Developer",
		"seo_desc": "Retainer mensual y sprints acotados de diseño, Nuxt, WebGL/GLSL e IA para estudios, agencias y startups.",
		"hero_headline": "Partner Fractional · 2 cupos disponibles por mes",
		"hero_title": "Design Engineering & Creative Dev a demanda",
		"hero_desc": "+20 años uniendo dirección de arte, UX/UI, motion y código front-end en producción (Nuxt, Vue, Three.js/GLSL y flujos con IA + MCP) para estudios, agencias y startups que quieren velocidad senior sin sumar costos fijos.",
		"cta_primary": "Consultar disponibilidad",
		"cta_secondary": "Ver modalidades",
		"mail_subject_intro": "Consulta Partner Fractional — Santiago Toyos",
		"mail_subject_sprint": "Consulta Trial Sprint (1 semana)",
		"mail_subject_fractional": "Consulta Retainer Fractional Creative Dev",
		"mail_subject_care": "Consulta Retainer Care & Polish",
		"plans_title": "Modalidades de trabajo",
		"plans_desc": "Alcance claro, comunicación asincrónica y cero sorpresas. Sin contratos anuales.",
		"plan_sprint_title": "Trial Sprint",
		"plan_sprint_desc": "1 entregable acotado en 1 semana para probar dinámica de trabajo antes de pasar a mensual.",
		"plan_sprint_price": "USD 500",
		"plan_sprint_cycle": "/sprint",
		"plan_sprint_period": "pago único · 6 a 8 horas",
		"plan_sprint_tagline": "Ideal para empezar sin riesgo",
		"plan_sprint_terms": "Entrega cerrada en 5 días hábiles",
		"plan_sprint_f1": "Prototipo interactivo navegable (Figma → Nuxt)",
		"plan_sprint_f2": "O sección diferencial con shader GLSL / motion",
		"plan_sprint_f3": "O auditoría UX + performance + setup Meta CAPI",
		"plan_sprint_f4": "Código limpio listo para pasar a producción",
		"plan_sprint_cta": "Reservar Trial Sprint",
		"plan_fractional_title": "Fractional Creative Dev",
		"plan_fractional_desc": "Tu design engineer senior de cabecera para agencias de diseño, estudios y equipos de producto.",
		"plan_fractional_badge": "Más elegido",
		"plan_fractional_price": "USD 950",
		"plan_fractional_cycle": "/mes",
		"plan_fractional_period": "hasta 15 h/mes · facturación mensual",
		"plan_fractional_tagline": "Colaboración white-label disponible",
		"plan_fractional_terms": "Pago adelantado · cancelación con 15 días de aviso",
		"plan_fractional_f1": "Implementación Figma → Nuxt / Vue / Tailwind fiel al píxel",
		"plan_fractional_f2": "Interacciones, WebGL / Three.js y shaders GLSL rápidos en mobile",
		"plan_fractional_f3": "Prototipado acelerado con IA + reglas MCP para tu design system",
		"plan_fractional_f4": "Soporte directo por Slack, Linear o GitHub (respuesta 24–48 h)",
		"plan_fractional_f5": "Prioridad en agenda sin presupuestar cada tarea",
		"plan_fractional_cta": "Reservar cupo mensual",
		"plan_care_title": "Care & Polish",
		"plan_care_desc": "Mantenimiento técnico, optimización y mejoras continuas para plataformas ya publicadas.",
		"plan_care_price": "USD 450",
		"plan_care_cycle": "/mes",
		"plan_care_period": "hasta 8 h/mes · facturación mensual",
		"plan_care_tagline": "Tu web siempre rápida y al día",
		"plan_care_terms": "Sin permanencia · cancelación con 15 días de aviso",
		"plan_care_f1": "Mantenimiento técnico en Nuxt, Vue o WordPress (Sage)",
		"plan_care_f2": "Optimización de Core Web Vitals y SEO técnico",
		"plan_care_f3": "Analítica avanzada, GA4 y Meta Conversions API (server-side)",
		"plan_care_f4": "Ajustes UX/UI, nuevas secciones y soporte prioritario",
		"plan_care_cta": "Consultar Care & Polish",
		"workflow_title": "Cómo trabajamos",
		"workflow_desc": "Un flujo pensado para que tu equipo avance más rápido sin sumar fricción.",
		"pillar_1_title": "Asincrónico primero",
		"pillar_1_desc": "Trabajamos por Slack, Linear, GitHub o email con entregas concretas y videos cortos. Sin reuniones innecesarias que corten la semana.",
		"pillar_2_title": "Cero pérdida entre diseño y código",
		"pillar_2_desc": "Un mismo criterio senior desde la dirección de arte hasta el deploy final: tipografía, motion, estados y performance cuidados al detalle.",
		"pillar_3_title": "Acelerado con IA + MCP",
		"pillar_3_desc": "Claude, Gemini y reglas de proyecto configuradas para mantener consistencia estricta con tu sistema de diseño y entregar más rápido.",
		"pillar_4_title": "Buenos Aires (UTC-3)",
		"pillar_4_desc": "Solapamiento laboral directo con la Costa Este de EE. UU., Latinoamérica y tarde de Europa. Comunicación fluida en español e inglés.",
		"proof_title": "Referencias recientes",
		"proof_desc": "Ejemplos reales en producción que combinan dirección visual e ingeniería moderna.",
		"proof_kinoto_desc": "Marca completa + e-commerce headless en Nuxt 4, checkout local, Meta CAPI server-side y rastreo QR físico-digital.",
		"proof_luznegra_desc": "Escenario 3D interactivo en Three.js con modelos GLTF, transición día/noche y Contentful CMS optimizado para mobile.",
		"proof_sanders_desc": "Dirección de arte editorial, front-end en Nuxt y shaders GLSL a medida manteniendo tiempos de carga mínimos.",
		"faqs_title": "Preguntas frecuentes",
		"faqs_desc": "Detalles prácticos sobre disponibilidad, white-label y facturación.",
		"faq_1_q": "¿Trabajás en modalidad white-label para agencias o estudios?",
		"faq_1_a": "Sí. Puedo integrarme a tu Slack/GitHub como parte de tu equipo o trabajar detrás de escena entregando repositorios y builds listos para tus clientes.",
		"faq_2_q": "¿Qué pasa si un mes necesitamos más o menos horas?",
		"faq_2_a": "Si surge un requerimiento grande que excede tu bloque mensual, te paso una estimación acotada aparte o lo agendamos en el mes siguiente. Las horas no usadas pueden trasladarse hasta un 25% al mes próximo avisando con anticipación.",
		"faq_3_q": "¿Cómo funcionan los pagos y la cancelación?",
		"faq_3_a": "Los planes mensuales se abonan por adelantado entre el 1 y el 5 de cada mes (transferencia USD, Wise, Payoneer o factura local en Argentina). No hay contratos anuales: podés pausar o cancelar avisando 15 días antes.",
		"faq_4_q": "¿Qué stack técnico cubrís en el día a día?",
		"faq_4_a": "Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Nuxt UI, Three.js, shaders GLSL, WordPress (Sage), analítica server-side (GA4 / Meta CAPI), Figma, motion/3D y flujos de desarrollo asistido con Claude, Gemini y servidores MCP.",
		"cta_title": "¿Charlamos 15 minutos sobre tu equipo o proyecto?",
		"cta_desc": "Contame brevemente qué necesitás resolver este trimestre y vemos si un Trial Sprint o un cupo mensual encaja con tu flujo.",
		"cta_back": "Volver al inicio"
	},
	"en": {
		"seo_title": "Fractional Partner · Design Engineer & Creative Developer",
		"seo_desc": "Monthly retainers and focused sprints bridging art direction, Nuxt, WebGL/GLSL, and AI-augmented engineering for boutique studios and startups.",
		"hero_headline": "Fractional Partner · 2 spots available per month",
		"hero_title": "Senior Design Engineering & Creative Dev on retainer",
		"hero_desc": "20+ years bridging art direction, UX/UI, motion, and production front-end code (Nuxt, Vue, Three.js/GLSL, and AI + MCP workflows) for studios, agencies, and founders who want senior craft without full-time overhead.",
		"cta_primary": "Check availability",
		"cta_secondary": "View plans",
		"mail_subject_intro": "Fractional Partner Inquiry — Santiago Toyos",
		"mail_subject_sprint": "1-Week Trial Sprint Inquiry",
		"mail_subject_fractional": "Fractional Creative Dev Retainer Inquiry",
		"mail_subject_care": "Care & Polish Retainer Inquiry",
		"plans_title": "Engagement options",
		"plans_desc": "Predictable scope, async-first collaboration, and zero long-term lock-in.",
		"plan_sprint_title": "Trial Sprint",
		"plan_sprint_desc": "One focused deliverable in 1 week to test fit and execution speed before moving to a retainer.",
		"plan_sprint_price": "USD 650",
		"plan_sprint_cycle": "/sprint",
		"plan_sprint_period": "one-time · 6 to 8 hours",
		"plan_sprint_tagline": "Low-friction way to start",
		"plan_sprint_terms": "Delivered within 5 business days",
		"plan_sprint_f1": "Clickable interactive prototype (Figma → Nuxt)",
		"plan_sprint_f2": "Or a signature WebGL / custom GLSL shader section",
		"plan_sprint_f3": "Or a UX + performance audit & Meta CAPI setup",
		"plan_sprint_f4": "Clean, production-ready code handover",
		"plan_sprint_cta": "Book a Trial Sprint",
		"plan_fractional_title": "Fractional Creative Dev",
		"plan_fractional_desc": "Your dedicated senior design engineer for branding studios, digital agencies, and product teams.",
		"plan_fractional_badge": "Most popular",
		"plan_fractional_price": "USD 1,200",
		"plan_fractional_cycle": "/mo",
		"plan_fractional_period": "up to 15 h/mo · billed monthly",
		"plan_fractional_tagline": "White-label friendly for agencies",
		"plan_fractional_terms": "Billed in advance · cancel anytime with 15 days notice",
		"plan_fractional_f1": "Pixel-faithful Figma → Nuxt / Vue / Tailwind implementation",
		"plan_fractional_f2": "Micro-interactions, Three.js & custom GLSL tuned for mobile",
		"plan_fractional_f3": "AI-accelerated prototyping with MCP & design-system rules",
		"plan_fractional_f4": "Async priority support via Slack, Linear, or GitHub (24–48h)",
		"plan_fractional_f5": "Reserved monthly capacity without quoting every task",
		"plan_fractional_cta": "Reserve monthly slot",
		"plan_care_title": "Care & Polish",
		"plan_care_desc": "Ongoing engineering, performance tuning, and visual polish for live websites and platforms.",
		"plan_care_price": "USD 600",
		"plan_care_cycle": "/mo",
		"plan_care_period": "up to 8 h/mo · billed monthly",
		"plan_care_tagline": "Keep your site fast and sharp",
		"plan_care_terms": "No lock-in · cancel anytime with 15 days notice",
		"plan_care_f1": "Ongoing maintenance for Nuxt, Vue, or WordPress (Sage)",
		"plan_care_f2": "Core Web Vitals and technical SEO optimization",
		"plan_care_f3": "GA4 & server-side Meta Conversions API tracking",
		"plan_care_f4": "UI refinements, new landing sections & priority support",
		"plan_care_cta": "Inquire about Care & Polish",
		"workflow_title": "How we work together",
		"workflow_desc": "Designed to plug cleanly into your studio or product workflow without overhead.",
		"pillar_1_title": "Async-first execution",
		"pillar_1_desc": "Clear updates via Slack, Linear, GitHub, or short Loom walkthroughs — protecting deep work and avoiding bloated status meetings.",
		"pillar_2_title": "Zero handoff friction",
		"pillar_2_desc": "One senior craftsperson taking typography, layout, motion, and front-end architecture all the way to production.",
		"pillar_3_title": "AI + MCP augmented",
		"pillar_3_desc": "Agentic coding with Claude, Gemini, and strict project rules/MCP servers so speed never compromises design-system consistency.",
		"pillar_4_title": "Buenos Aires (UTC-3)",
		"pillar_4_desc": "Direct working-hours overlap with US East Coast, Latin America, and European afternoons. Fluent in English and Spanish.",
		"proof_title": "Selected proof of work",
		"proof_desc": "Live builds combining visual direction, interactive craft, and modern front-end architecture.",
		"proof_kinoto_desc": "End-to-end brand + headless Nuxt 4 e-commerce with serverless APIs, Meta CAPI server-side tracking, and QR guerrilla attribution.",
		"proof_luznegra_desc": "Interactive Three.js GLTF scene with day/night lighting and Contentful CMS optimized for smooth mobile performance.",
		"proof_sanders_desc": "Editorial art direction, Nuxt front-end, and bespoke GLSL shaders delivering fluid visuals with minimal load times.",
		"faqs_title": "Common questions",
		"faqs_desc": "Practical details on white-label collaboration, scope, and billing.",
		"faq_1_q": "Do you work white-label with agencies and studios?",
		"faq_1_a": "Yes. I can join your Slack/GitHub as an embedded design engineer or deliver clean repositories and previews behind the scenes for your client handoff.",
		"faq_2_q": "What if we need more or fewer hours in a given month?",
		"faq_2_a": "Larger scoped requests outside your monthly allocation can be quoted as an add-on sprint or scheduled into the next cycle. Up to 25% of unused hours can roll over once with advance notice.",
		"faq_3_q": "How do billing and cancellation work?",
		"faq_3_a": "Retainers are billed monthly in advance between the 1st and 5th via Wise, Payoneer, or international USD wire. No annual contracts — pause or cancel with 15 days notice.",
		"faq_4_q": "What stack do you cover day to day?",
		"faq_4_a": "Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Nuxt UI, Three.js, custom GLSL shaders, WordPress (Sage), server-side analytics (GA4 / Meta CAPI), Figma, motion/3D, and AI-assisted workflows with Claude, Gemini, and MCP.",
		"cta_title": "Up for a quick 15-minute intro?",
		"cta_desc": "Send a short note about your upcoming builds or bottlenecks, and we'll see if a Trial Sprint or monthly slot makes sense.",
		"cta_back": "Back to overview"
	}
}
</i18n>
