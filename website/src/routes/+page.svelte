<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { SITE_DESCRIPTION, SITE_NAME } from '#lib/site.js';

	const docsUrl = resolve('/docs');

	onMount(() => {
		window.location.replace(docsUrl);
	});
</script>

<svelte:head>
	<title>{SITE_NAME} documentation</title>
	<meta name="description" content={SITE_DESCRIPTION} />
	<meta http-equiv="refresh" content={`0; url=${docsUrl}`} />
	<link rel="canonical" href={docsUrl} />
</svelte:head>

<div class="redirect" aria-live="polite">
	<p>Redirecting to the <a href={docsUrl}>documentation</a>…</p>
</div>

<style>
	.redirect {
		display: grid;
		min-height: min(60vh, 32rem);
		place-items: center;
		padding: 2rem;
		color: var(--text-soft);
		font-family: var(--font-sans, system-ui, sans-serif);
	}

	a {
		color: var(--accent-strong);
	}
</style>
