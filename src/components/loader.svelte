<script lang="ts">
	import { afterNavigate, beforeNavigate } from '$app/navigation'
	import { Tween } from 'svelte/motion'
	import { cubicOut } from 'svelte/easing'

	let show_loading_bar = $state(false)
	let hide_timeout: ReturnType<typeof setTimeout>

	const progress = new Tween(0, {
		duration: 3500, // The time it takes to move between values
		easing: cubicOut // The easing function to use
	})

	beforeNavigate(({ from, to, shallow }) => {
		if (shallow) return

		if (from?.url.pathname !== to?.url.pathname) {
			// Cancel a pending hide so a quick second navigation doesn't blank the bar mid-load.
			clearTimeout(hide_timeout)
			show_loading_bar = true
			progress.set(0.7)
		}
	})

	afterNavigate(({ shallow }) => {
		if (shallow) return

		progress.set(1, { duration: 500 })

		hide_timeout = setTimeout(() => {
			show_loading_bar = false
			progress.set(0, { duration: 0 })
		}, 600)
	})
</script>

{#if show_loading_bar}
	<div class="progress">
		<div class="bar" style:transform="scaleX({progress.current})"></div>
	</div>
{/if}

<style lang="css">
	.progress {
		background-color: currentColor;
		block-size: 0.125rem;
		inset: 0 0 auto;
		position: fixed;
		z-index: 2000;
	}

	.bar {
		background-color: oklch(56.09% 0.1883 266.41);
		block-size: 100%;
		transform-origin: left;
		will-change: transform;
	}
</style>
