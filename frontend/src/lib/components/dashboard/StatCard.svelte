<script lang="ts">
	import type { Component } from "svelte";

	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle,
	} from "#lib/components/ui/card/index.ts";

	let {
		title,
		value,
		description,
		icon: Icon,
	}: {
		title: string;
		value: string | number;
		description: string;
		icon: Component<{ size?: number }>;
	} = $props();
</script>

<Card class="gap-3 py-5 shadow-none transition-colors hover:border-primary/30">
	<CardHeader
		class="flex flex-row items-center justify-between space-y-0 px-5"
	>
		<CardTitle class="text-sm font-medium text-muted-foreground">
			{title}
		</CardTitle>

		<Icon size={18} class="text-muted-foreground" />
	</CardHeader>

	<CardContent class="px-5">
		<div class="text-2xl font-semibold tracking-tight">
			{value}
		</div>

		<p class="mt-1 text-xs text-muted-foreground">
			{description}
		</p>
	</CardContent>
</Card>
