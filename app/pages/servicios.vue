<script setup lang="ts">
import type { ButtonProps, PricingPlanProps } from '@nuxt/ui'

defineI18nRoute({
	paths: {
		es: '/servicios',
		en: '/services'
	}
})

const { t, locale } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()

const { siteUrl, ogImageUrl } = useOgImage()

const mailtoHref = (subject: string) =>
	`mailto:ppikachu@gmail.com?subject=${encodeURIComponent(subject)}`

const heroLinks = computed<ButtonProps[]>(() => [
	{
		label: t('cta_primary'),
		to: mailtoHref(t('mail_subject_intro')),
		icon: 'i-pixelarticons-mail',
		color: 'primary',
		variant: 'solid'
	},
	{
		label: t('cta_secondary'),
		to: '#modalidades',
		trailingIcon: 'i-pixelarticons-arrow-right',
		color: 'neutral',
		variant: 'outline'
	}
])

const plans = computed<PricingPlanProps[]>(() => [
	{
		title: t('plan_monthly_title'),
		description: t('plan_monthly_desc'),
		features: [
			t('plan_monthly_f1'),
			t('plan_monthly_f2'),
			t('plan_monthly_f3'),
			t('plan_monthly_f4')
		],
		button: {
			label: t('plan_monthly_cta'),
			to: mailtoHref(t('mail_subject_monthly'))
		}
	},
	{
		title: t('plan_project_title'),
		description: t('plan_project_desc'),
		features: [
			t('plan_project_f1'),
			t('plan_project_f2'),
			t('plan_project_f3')
		],
		button: {
			label: t('plan_project_cta'),
			to: mailtoHref(t('mail_subject_project'))
		}
	},
	{
		title: t('plan_video_title'),
		description: t('plan_video_desc'),
		features: [
			t('plan_video_f1'),
			t('plan_video_f2'),
			t('plan_video_f3')
		],
		button: {
			label: t('plan_video_cta'),
			to: mailtoHref(t('mail_subject_video'))
		}
	},
	{
		title: t('plan_care_title'),
		description: t('plan_care_desc'),
		features: [
			t('plan_care_f1'),
			t('plan_care_f2'),
			t('plan_care_f3')
		],
		button: {
			label: t('plan_care_cta'),
			to: mailtoHref(t('mail_subject_care'))
		}
	}
])

const workflowPillars = computed(() => [
	{
		title: t('pillar_1_title'),
		description: t('pillar_1_desc'),
		icon: 'i-pixelarticons-code'
	},
	{
		title: t('pillar_2_title'),
		description: t('pillar_2_desc'),
		icon: 'i-pixelarticons-users'
	},
	{
		title: t('pillar_3_title'),
		description: t('pillar_3_desc'),
		icon: 'i-pixelarticons-clock'
	},
	{
		title: t('pillar_4_title'),
		description: t('pillar_4_desc'),
		icon: 'i-pixelarticons-globe'
	}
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
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImageType: 'image/png',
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
		<UPageHero
			:headline="t('hero_headline')"
			:title="t('hero_title')"
			:description="t('hero_desc')"
			:links="heroLinks"
		/>

		<section id="modalidades">
			<UPageFeature
				:title="t('plans_title')"
				:description="t('plans_desc')"
				:ui="{
					root: 'mt-8'
				}"
			/>

			<UPricingPlans
				:plans="plans"
				:ui="{
					base: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'
				}"
			/>
		</section>

		<section id="como-trabajo">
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
		"seo_title": "Servicios · Diseño, motion y desarrollo front-end",
		"seo_desc": "Diseño visual, UX/UI, video, motion y desarrollo front-end en Nuxt, Vue y 3D/WebGL para estudios, agencias y startups.",
		"hero_headline": "Servicios",
		"hero_title": "Diseño, motion y desarrollo front-end para estudios y equipos",
		"hero_desc": "Hace más de 20 años trabajo entre el diseño visual, el movimiento y el código. Me sumo a estudios, agencias y startups para crear sitios web, piezas interactivas en 3D/WebGL, motion y video.",
		"cta_primary": "Escribime",
		"cta_secondary": "Ver modalidades",
		"mail_subject_intro": "Consulta — Santiago Toyos",
		"mail_subject_monthly": "Consulta acompañamiento mensual",
		"mail_subject_project": "Consulta proyecto puntual",
		"mail_subject_video": "Consulta video y motion",
		"mail_subject_care": "Consulta mantenimiento y mejoras",
		"plans_title": "Modalidades de trabajo",
		"plans_desc": "Cuatro formas simples de trabajar juntos, según lo que necesites resolver.",
		"plan_monthly_title": "Acompañamiento mensual",
		"plan_monthly_desc": "Para estudios, agencias o equipos de producto que necesitan respaldo continuo en diseño y front-end.",
		"plan_monthly_f1": "Diseño UX/UI e implementación en Nuxt, Vue y Tailwind",
		"plan_monthly_f2": "Interacciones, motion y 3D/WebGL (Three.js y shaders)",
		"plan_monthly_f3": "Auditoría de rendimiento, accesibilidad, SEO y buenas prácticas web",
		"plan_monthly_f4": "Integración directa a tu Slack, GitHub o la herramienta que use tu equipo",
		"plan_monthly_cta": "Consultar por mensual",
		"plan_project_title": "Proyecto puntual",
		"plan_project_desc": "Un entregable concreto y acotado, ideal para una necesidad específica o para probar cómo trabajamos.",
		"plan_project_f1": "Un sitio completo, landing o prototipo navegable",
		"plan_project_f2": "Una sección interactiva, animación o shader a medida",
		"plan_project_f3": "Entrega lista para producción y traspaso limpio del código",
		"plan_project_cta": "Consultar por proyecto",
		"plan_video_title": "Video y motion",
		"plan_video_desc": "Piezas audiovisuales, animación y postproducción para campañas, productos o proyectos editoriales.",
		"plan_video_f1": "Motion graphics, animación 2D/3D y visuales generativos",
		"plan_video_f2": "Edición de video, composición digital (VFX) y color",
		"plan_video_f3": "Postproducción, sonido y entregas listas para web, redes o broadcast",
		"plan_video_cta": "Consultar por video",
		"plan_care_title": "Mantenimiento y mejoras",
		"plan_care_desc": "Para sitios ya publicados que necesitan mantenerse rápidos, actualizados y prolijos.",
		"plan_care_f1": "Soporte y evolución en Nuxt, Vue o WordPress",
		"plan_care_f2": "Ajustes visuales, nuevas secciones y mejoras de rendimiento",
		"plan_care_f3": "SEO técnico, analítica y medición",
		"plan_care_cta": "Consultar por mantenimiento",
		"workflow_title": "Cómo trabajo",
		"workflow_desc": "Sin vueltas ni burocracia.",
		"pillar_1_title": "Diseño y código juntos",
		"pillar_1_desc": "Hago el diseño y lo paso a código yo mismo, sin perder criterio en el camino. También uso herramientas de IA en el día a día para iterar más rápido, siempre con control manual sobre el resultado.",
		"pillar_2_title": "Directo o detrás de escena",
		"pillar_2_desc": "Puedo sumarme a tu equipo como uno más o trabajar en segundo plano entregando repositorios y previews listos para tus clientes.",
		"pillar_3_title": "Pocas reuniones",
		"pillar_3_desc": "Prefiero trabajar por Slack, GitHub, mail o la herramienta que use tu equipo, con avances concretos y videos cortos cuando hace falta explicar algo, dejando las llamadas para lo necesario.",
		"pillar_4_title": "Horario y acuerdos simples",
		"pillar_4_desc": "Estoy en Buenos Aires (UTC-3), con buen margen de horario para Latinoamérica, EE. UU. y tarde de Europa. Sin contratos anuales; acuerdos claros y flexibles.",
		"cta_title": "¿Tenés algo en mente?",
		"cta_desc": "Mandame un mail contándome en qué andás y qué necesitás resolver. Te respondo con una idea clara de cómo encararlo.",
		"cta_back": "Ver portfolio"
	},
	"en": {
		"seo_title": "Services · Design, Motion & Front-End Development",
		"seo_desc": "Visual design, UX/UI, video, motion, and front-end development in Nuxt, Vue, and 3D/WebGL for studios, agencies, and startups.",
		"hero_headline": "Services",
		"hero_title": "Design, motion, and front-end development for studios and teams",
		"hero_desc": "For over 20 years I've worked across visual design, motion, and code. I join studios, agencies, and startups to build websites, interactive 3D/WebGL work, animation, and video.",
		"cta_primary": "Get in touch",
		"cta_secondary": "See options",
		"mail_subject_intro": "Inquiry — Santiago Toyos",
		"mail_subject_monthly": "Monthly collaboration inquiry",
		"mail_subject_project": "Scoped project inquiry",
		"mail_subject_video": "Video & motion inquiry",
		"mail_subject_care": "Maintenance & polish inquiry",
		"plans_title": "Ways to work together",
		"plans_desc": "Four straightforward setups depending on what you need.",
		"plan_monthly_title": "Monthly collaboration",
		"plan_monthly_desc": "For studios, agencies, or product teams that need steady help with design and front-end.",
		"plan_monthly_f1": "UX/UI design and implementation in Nuxt, Vue, and Tailwind",
		"plan_monthly_f2": "Interactions, motion, and 3D/WebGL (Three.js & shaders)",
		"plan_monthly_f3": "Performance, accessibility, SEO, and web best-practices audits",
		"plan_monthly_f4": "Direct communication in your Slack, GitHub, or whatever tools your team uses",
		"plan_monthly_cta": "Ask about monthly",
		"plan_project_title": "Scoped project",
		"plan_project_desc": "One clear deliverable, useful for a specific build or as a first project together.",
		"plan_project_f1": "A full website, landing page, or working prototype",
		"plan_project_f2": "A custom interactive section, animation, or shader",
		"plan_project_f3": "Clean, production-ready code handover",
		"plan_project_cta": "Ask about a project",
		"plan_video_title": "Video & motion",
		"plan_video_desc": "Motion design, animation, and post-production for campaigns, products, or editorial pieces.",
		"plan_video_f1": "Motion graphics, 2D/3D animation, and generative visuals",
		"plan_video_f2": "Video editing, compositing (VFX), and color grading",
		"plan_video_f3": "Post-production, sound, and deliverables for web, social, or broadcast",
		"plan_video_cta": "Ask about video",
		"plan_care_title": "Maintenance & polish",
		"plan_care_desc": "For live websites that need to stay fast, up to date, and well cared for.",
		"plan_care_f1": "Ongoing support for Nuxt, Vue, or WordPress",
		"plan_care_f2": "UI updates, new sections, and performance fixes",
		"plan_care_f3": "Technical SEO and analytics setup",
		"plan_care_cta": "Ask about maintenance",
		"workflow_title": "How I work",
		"workflow_desc": "Clear and straightforward.",
		"pillar_1_title": "Design and code together",
		"pillar_1_desc": "I handle both the visual design and the front-end build, so nothing gets lost between Figma and production. I also use AI tools day to day to move faster, while keeping every design and code decision hands-on.",
		"pillar_2_title": "Embedded or behind the scenes",
		"pillar_2_desc": "I can join your team directly or work in the background, handing over clean repos and previews for your clients.",
		"pillar_3_title": "Light on meetings",
		"pillar_3_desc": "Mostly async through Slack, GitHub, email, or your team's tools, with real progress links and short screen recordings when needed. Calls only when they actually help.",
		"pillar_4_title": "Timezone & simple terms",
		"pillar_4_desc": "Based in Buenos Aires (UTC-3), overlapping with the Americas, US East Coast, and European afternoons. No annual contracts; simple, flexible agreements.",
		"cta_title": "Have something in mind?",
		"cta_desc": "Send me a short email with what you're working on and what you need help with. I'll get back to you with a clear take on how we could approach it.",
		"cta_back": "View portfolio"
	}
}
</i18n>
