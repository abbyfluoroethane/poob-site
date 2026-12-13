<script lang="ts">
	import { Switch as SwitchPrimitive } from "bits-ui";
	import { cn, type WithoutChildrenOrChild } from "@/lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		checked = $bindable(false),
		size = "default",
		...restProps
	}: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
		size?: "sm" | "default" | "lg";
	} = $props();
</script>

<!--
	poob changes: the "lg" size is 92 x 52 px with a 42px thumb. The checked
	color is Runway and the thumb is white. The switch moves in 150 ms.
-->
<SwitchPrimitive.Root
	bind:ref
	bind:checked
	data-slot="switch"
	data-size={size}
	class={cn(
		"peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors duration-150 data-checked:bg-brand data-unchecked:bg-input data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=lg]:h-[52px] data-[size=lg]:w-[92px] data-[size=lg]:p-1 data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]",
		className
	)}
	{...restProps}
>
	<SwitchPrimitive.Thumb
		data-slot="switch-thumb"
		class={cn(
			"pointer-events-none block rounded-full bg-white ring-0 transition-transform duration-150 data-unchecked:translate-x-0 group-data-[size=default]/switch:size-4 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%_-_2px)] group-data-[size=lg]/switch:size-[42px] group-data-[size=lg]/switch:data-checked:translate-x-10 group-data-[size=sm]/switch:size-3 group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%_-_2px)]"
		)}
	/>
</SwitchPrimitive.Root>
