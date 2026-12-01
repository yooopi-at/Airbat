<script lang="ts">
	import type { Snippet } from 'svelte';
	import PageHero from './PageHero.svelte';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<svelte:head>
	<title>{title} – Airbat</title>
</svelte:head>

<PageHero {title} />

<div class="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
	<div
		class="prose max-w-none prose-slate prose-headings:font-display prose-headings:font-semibold prose-a:text-primary"
	>
		{@render children()}
	</div>
</div>
