<script lang="ts">
	import { prefs } from '#library/stores.ts'
	import { browser } from '$app/env'
	import Button from '#components/button.svelte'
	import { slide, fly } from 'svelte/transition'

	let details = $state(false)
</script>

{#if browser && $prefs.cookies === undefined}
	<div class="cookies" role="region" aria-label="Cookie consent" in:fly={{ y: 50 }} out:fly={{ y: 50 }}>
		<div class="title">This site uses cookies to measure and improve your experience.</div>
		{#if details}
			<div class="details" transition:slide>
				We use cookies to improve your experience.<br />"Essential" cookies are needed for the site to
				function.
				<dl>
					<dt>Essential</dt>
					<dd>Online support</dd>
					<dd>Country preference</dd>
					<dd>Cookie preference</dd>
					<dt>Analysis / Tracking</dt>
					<dd>Google Analytics</dd>
				</dl>
			</div>
		{/if}
		<Button onclick={() => ($prefs.cookies = false)}>Opt-out</Button>
		<Button onclick={() => (details = !details)}>Details</Button>
		<Button onclick={() => ($prefs.cookies = true)}>Accept</Button>
	</div>
{/if}

<style lang="css">
	.cookies {
		background-color: oklch(100% 0 0);
		border-radius: var(--r-14);
		box-shadow: 0 10px 40px oklch(0% 0 0 / 0.2);
		color: var(--c-black);
		display: grid;
		gap: 0 2rem;
		grid-template-columns: auto auto 1fr;
		inset: auto auto 0.5rem 0.5rem;
		max-inline-size: min(48ch, 100% - 1rem);
		padding: 2rem;
		position: fixed;
		z-index: 1;

		@media (--from-tablet) {
			inset: auto auto 1rem 1rem;
		}
	}

	/* :global because the Accept button's element is rendered by the Button component. */
	.cookies > :global(:last-child) {
		justify-self: end;
	}

	.title {
		grid-column: 1 / -1;
		font: 500 var(--f-body);
		margin-block-end: 1rem;
	}

	.details {
		grid-column: 1 / -1;
	}
</style>
