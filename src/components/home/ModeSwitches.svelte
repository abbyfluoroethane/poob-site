<script lang="ts">
	import * as Card from "@/components/ui/card";
	import { Label } from "@/components/ui/label";
	import { Switch } from "@/components/ui/switch";

	// The two switches are exclusive. One is on at all times.
	let founder = $state(true);

	const rowLabel =
		"cursor-pointer text-[clamp(22px,3.2vw,36px)] leading-none font-bold tracking-[0.01em]";
</script>

<div class="wrap grid items-center gap-12 md:grid-cols-2">
	<div>
		<h2 class="heading" aria-live="polite">
			{founder ? "You can just build things." : "You can just post things."}
		</h2>
		<p class="serif mt-3 text-[clamp(30px,4vw,48px)] leading-none">it's on poob.</p>
	</div>

	<Card.Root class="[--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(9)]">
		<Card.Content class="gap-[18px]">
			<div class="flex items-center justify-between gap-5">
				<Label for="mode-post" class={[rowLabel, founder && "text-muted-foreground"]}>
					SHITPOSTING
				</Label>
				<Switch
					id="mode-post"
					size="lg"
					bind:checked={() => !founder, (checked) => (founder = !checked)}
				/>
			</div>
			<div class="flex items-center justify-between gap-5">
				<Label for="mode-founder" class={[rowLabel, !founder && "text-muted-foreground"]}>
					FOUNDER MODE
				</Label>
				<Switch
					id="mode-founder"
					size="lg"
					bind:checked={() => founder, (checked) => (founder = checked)}
				/>
			</div>
		</Card.Content>
	</Card.Root>
</div>
