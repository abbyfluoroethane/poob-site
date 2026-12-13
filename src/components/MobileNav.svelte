<script lang="ts">
	import MenuIcon from "@lucide/svelte/icons/menu";
	import { Button } from "@/components/ui/button";
	import * as Sheet from "@/components/ui/sheet";

	interface Link {
		label: string;
		href: string;
		current: boolean;
	}

	let { links, cta }: { links: Link[]; cta: string } = $props();
	let open = $state(false);
</script>

<!-- The menu for small screens. The header shows it below 768px. -->
<Sheet.Root bind:open>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button variant="outline" size="icon" aria-label="Open menu" {...props}>
				<MenuIcon class="size-[18px]" aria-hidden="true" />
			</Button>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Content side="right" class="w-[min(320px,85vw)] gap-0">
		<Sheet.Header class="px-6 pt-6 pb-2">
			<Sheet.Title class="wordmark text-[30px]">poob</Sheet.Title>
			<Sheet.Description class="sr-only">Site menu</Sheet.Description>
		</Sheet.Header>
		<nav aria-label="Menu" class="flex flex-col px-6">
			{#each links as link (link.href)}
				<a
					href={link.href}
					aria-current={link.current ? "page" : undefined}
					class="flex min-h-14 items-center border-b border-border text-2xl font-bold tracking-[-0.035em] no-underline aria-[current=page]:text-muted-foreground"
					onclick={() => (open = false)}
				>
					{link.label}
				</a>
			{/each}
		</nav>
		<div class="mt-auto p-6">
			<Button variant="brand" size="lg" href={cta} class="w-full" onclick={() => (open = false)}>
				Go Founder Mode
			</Button>
		</div>
	</Sheet.Content>
</Sheet.Root>
