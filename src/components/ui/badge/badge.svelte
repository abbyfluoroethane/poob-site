<script lang="ts" module>
	import { type VariantProps, tv } from "tailwind-variants";

	// poob changes: rounded-full, 13px text, a 32px height, and the brand variant.
	export const badgeVariants = tv({
		base: "group/badge inline-flex min-h-8 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors [&>svg]:pointer-events-none [&>svg]:size-3!",
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground [a]:hover:bg-primary/85",
				// Runway. The text is Founder Black in the two themes.
				brand: "bg-brand text-brand-foreground [a]:hover:bg-brand/90",
				secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
				outline: "border-input bg-card text-muted-foreground [a]:hover:bg-muted",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	});

	export type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "@/lib/utils.js";
	import type { HTMLAnchorAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		href,
		class: className,
		variant = "default",
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes> & {
		variant?: BadgeVariant;
	} = $props();
</script>

<svelte:element
	this={href ? "a" : "span"}
	bind:this={ref}
	data-slot="badge"
	{href}
	class={cn(badgeVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
