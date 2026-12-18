<script lang="ts">
	import { Trash } from "@lucide/svelte";

	import type { Todo } from "#lib/types/todo.ts";
	import Checkbox from "#lib/components/ui/checkbox/checkbox.svelte";
	import Button from "#lib/components/ui/button/button.svelte";

	let {
		todo,
		onToggle,
		onDelete,
	}: {
		todo: Todo;
		onToggle: (todo: Todo) => void;
		onDelete: (id: number) => void;
	} = $props();
</script>

<div
	class="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-accent/50"
>
	<Checkbox
		checked={todo.completed}
		onCheckedChange={() => onToggle(todo)}
		aria-label={`Mark ${todo.title} as ${todo.completed ? "incomplete" : "complete"}`}
	/>

	<span
		class={`min-w-0 flex-1 text-sm transition-colors ${
			todo.completed
				? "text-muted-foreground line-through"
				: "text-foreground"
		}`}
	>
		{todo.title}
	</span>

	<Button
		variant="ghost"
		size="icon"
		class="size-8 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100 focus-visible:opacity-100"
		onclick={() => onDelete(todo.id)}
		aria-label={`Delete ${todo.title}`}
	>
		<Trash size={15} />
	</Button>
</div>
