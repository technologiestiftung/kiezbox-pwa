import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { cityData } from './scripts/lib/vite-plugin-city.js';

export default defineConfig({
	plugins: [
		cityData(),
		// SvelteKit 3: all SvelteKit config goes here (there is no svelte.config.js anymore)
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			})
		}),
		tailwindcss()
	],
	worker: {
		// maplibre-gl v6 runs its worker as an ES module worker
		format: 'es'
	}
});
