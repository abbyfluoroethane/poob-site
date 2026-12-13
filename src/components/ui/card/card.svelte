<script lang="ts">
	import { cn, type WithElementRef } from "@/lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = "default",
		featured = false,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		size?: "default" | "sm";
		/** A featured card has a Founder Black border. */
		featured?: boolean;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="card"
	data-size={size}
	data-featured={featured}
	class={cn(
		// poob changes: a 1px border, no shadow, a 12px radius and 28px padding.
		"group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-lg border border-border bg-card py-(--card-spacing) text-card-foreground [--card-spacing:--spacing(7)] data-[featured=true]:border-foreground data-[size=sm]:[--card-spacing:--spacing(4)]",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
