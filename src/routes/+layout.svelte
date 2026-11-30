<script lang="ts">
	import { loadBox } from '#lib/config/box.ts';
	import { loadCity } from '#lib/config/city.ts';
	import { i18n } from '#lib/translations.js';
	import { onMount } from 'svelte';
	import '../app.css';

	let { children } = $props();

	// The city data (map, POIs, texts, default language) is loaded from /city/ at runtime,
	// everything below reads it via getCity(). Box values (getBox()) come from /box.json.
	const ready = Promise.all([
		loadCity().then((city) => i18n.loadTranslations(city.defaultLocale)),
		loadBox()
	]);
	ready.catch((error) => console.error(error));

	// detect service worker update
	async function detectSWUpdate() {
		const registration = await navigator.serviceWorker.ready;

		registration.addEventListener('updatefound', () => {
			const newSW = registration.installing;
			newSW?.addEventListener('statechange', () => {
				if (newSW.state === 'installed') {
					if (confirm('New version available. Reload?')) {
						newSW.postMessage({ type: 'SKIP_WAITING' });
						window.location.reload();
					}
				}
			});
		});
	}
	onMount(() => detectSWUpdate());
</script>

<div class="bg-grey-light h-full w-full">
	{#await ready then}
		{@render children?.()}
	{:catch}
		<!-- No translations without city data, so this message is fixed -->
		<p class="p-8 text-center">
			Die Stadtdaten konnten nicht geladen werden. Bitte die Seite neu laden.<br />
			City data could not be loaded. Please reload the page.
		</p>
	{/await}
</div>
