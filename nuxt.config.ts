export default defineNuxtConfig({
	compatibilityDate: '2026-01-01',

	devtools: { enabled: false },

	css: ['~/assets/css/main.css'],

	app: {
		head: {
			title: 'Zennix',
			htmlAttrs: { lang: 'en' },
			meta: [
				{ name: 'description', content: 'Zennix — software engineer. Small tools, quiet systems, and a few notes.' },
				{ name: 'theme-color', content: '#000000' },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:title', content: 'Zennix' },
				{ property: 'og:description', content: 'Small tools, quiet systems, and a few notes.' },
				{ property: 'og:image', content: '/og.svg' },
				{ name: 'twitter:card', content: 'summary_large_image' }
			],
			link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
		}
	},

	nitro: {
		prerender: {
			routes: ['/', '/404']
		}
	}
})
