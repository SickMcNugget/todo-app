<script lang="ts">
	import { Plus } from "@lucide/svelte";

	import Input from "#lib/components/ui/input/input.svelte";
	import Button from "#lib/components/ui/button/button.svelte";

	let {
		onAdd,
	}: {
		onAdd: (title: string) => Promise<boolean>;
	} = $props();

	let title = $state("");
	let submitting = $state(false);

	async function submit() {
		if (!title.trim() || submitting) return;

		submitting = true;

		try {
			const created = await onAdd(title.trim());

			if (created) {
				title = "";
			}
		} finally {
			submitting = false;
		}
	}
</script>

<form
	id="new-task"
	onsubmit={(event) => {
		event.preventDefault();
		void submit();
	}}
	class="flex items-center gap-3 rounded-xl border border-border bg-card p-2 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20"
>
	<Plus size={18} class="ml-2 shrink-0 text-muted-foreground" />

	<Input
		bind:value={title}
		placeholder="Add a new task..."
		aria-label="New task title"
		class="border-0 bg-transparent shadow-none focus-visible:ring-0"
	/>

	<Button type="submit" size="sm" disabled={!title.trim() || submitting}>
		{submitting ? "Adding..." : "Add task"}
	</Button>
</form>
