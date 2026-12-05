export function useOgImage() {
	const runtimeConfig = useRuntimeConfig()
	const { locale } = useI18n()

	const siteUrl = computed(() => (runtimeConfig.public.HOST || 'https://toyos.ar').replace(/\/$/, ''))

	const defaultOgImagePath = computed(() =>
		locale.value === 'en'
			? (runtimeConfig.public.OG_IMAGE_EN || '/OG-en.png')
			: (runtimeConfig.public.OG_IMAGE_ES || runtimeConfig.public.OG_IMAGE || '/OG-es.png')
	)

	const ogImageUrl = computed(() => `${siteUrl.value}${defaultOgImagePath.value}`)

	const formatAbsoluteUrl = (path?: string) => {
		if (!path) return undefined
		if (path.startsWith('http://') || path.startsWith('https://')) return path
		return `${siteUrl.value}${path.startsWith('/') ? '' : '/'}${path}`
	}

	return {
		siteUrl,
		defaultOgImagePath,
		ogImageUrl,
		formatAbsoluteUrl,
	}
}
