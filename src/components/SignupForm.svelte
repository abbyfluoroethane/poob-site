<script lang="ts">
	import { Button } from "@/components/ui/button";
	import { Input } from "@/components/ui/input";
	import { Label } from "@/components/ui/label";

	let email = $state("");
	let note = $state("");

	// This form sends nothing. It has no action, and the field has no name.
	function submit(event: SubmitEvent) {
		event.preventDefault();
		email = "";
		note = "It's on poob.";
	}
</script>

<form class="mt-2 flex flex-wrap justify-center gap-2.5" onsubmit={submit}>
	<Label for="email" class="sr-only">Work email</Label>
	<Input
		id="email"
		type="email"
		placeholder="you@startup.com"
		autocomplete="email"
		required
		bind:value={email}
		class="h-[52px] w-[min(320px,80vw)] rounded-full border-founder-black bg-oat-milk px-5 text-base font-medium text-founder-black placeholder:text-[#6B6B66] md:text-base dark:bg-oat-milk"
	/>
	<Button variant="ink" size="lg" type="submit">Get poob</Button>
</form>
<p class="min-h-6 font-semibold" role="status">{note}</p>
