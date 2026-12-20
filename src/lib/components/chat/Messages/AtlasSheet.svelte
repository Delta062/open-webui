<script>
	import { fade, fly } from 'svelte/transition';

	export let open = false;
	export let items = [];
	export let onClose = () => {};

	const portal = (node) => {
		document.body.appendChild(node);
		return { destroy: () => node.remove() };
	};
</script>

<svelte:window on:keydown={(e) => open && e.key === 'Escape' && onClose()} />

<div>
	<div use:portal>
		{#if open}
			<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
			<div
				class="atlas-shade fixed inset-0 z-[9998] bg-black/50"
				transition:fade={{ duration: 150 }}
				on:click={onClose}
			></div>
			<div
				class="atlas-sheet fixed inset-x-0 bottom-0 z-[9999] mx-auto max-h-[75dvh] max-w-md overflow-y-auto rounded-t-2xl bg-white px-3 pt-2 pb-[calc(0.875rem+env(safe-area-inset-bottom))] text-gray-900 shadow-2xl dark:bg-[#1f1f1f] dark:text-gray-100"
				role="menu"
				transition:fly={{ y: 320, duration: 220 }}
			>
				<div class="mx-auto mb-2 h-[5px] w-10 rounded-full bg-gray-300 dark:bg-gray-600"></div>
				{#each items as item}
					<button
						type="button"
						role="menuitem"
						class="flex w-full items-center gap-3.5 rounded-xl px-2 py-3 text-left active:bg-black/5 dark:active:bg-white/10"
						on:click={() => {
							onClose();
							item.run();
						}}
					>
						<span class="flex size-5 items-center justify-center">{@html item.icon}</span>
						<span>{item.label}</span>
					</button>
				{/each}
			</div>
		{/if}
	</div>
</div>
