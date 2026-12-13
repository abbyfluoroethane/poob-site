<script lang="ts">
	import * as Accordion from "@/components/ui/accordion";
	import type { Question } from "@/data/site";

	let { items, name = "faq" }: { items: readonly Question[]; name?: string } = $props();
</script>

<!-- One item is open at a time. An open item closes when you select it again. -->
<Accordion.Root type="single" class="border-t border-border">
	{#each items as item, index (item.q)}
		<Accordion.Item value={`${name}-${index}`}>
			<Accordion.Trigger>{item.q}</Accordion.Trigger>
			<Accordion.Content>{item.a}</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
