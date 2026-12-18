<script lang="ts">
	import { Moon, Sun } from "@lucide/svelte";

	import Button from "#lib/components/ui/button/button.svelte";
	import Separator from "#lib/components/ui/separator/separator.svelte";

	let {
		theme,
		toggleTheme,
	}: {
		theme: "light" | "dark";
		toggleTheme: () => void;
	} = $props();
</script>

<header
	class="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur-md sm:px-8"
>
	<div class="flex items-center gap-3 text-sm">
		<span class="text-muted-foreground"> Workspace </span>

		<span class="text-muted-foreground/50"></span>

		<span class="font-medium"> Overview </span>
	</div>

	<div class="flex items-center gap-2">
		<Separator orientation="vertical" class="mx-1 h-5" />

		<Button
			variant="ghost"
			size="icon"
			onclick={toggleTheme}
			aria-label="Toggle theme"
			title={theme === "light"
				? "Switch to dark mode"
				: "Switch to light mode"}
		>
			{#if theme === "light"}
				<Moon size={17} />
			{:else}
				<Sun size={17} />
			{/if}
		</Button>
	</div>
</header>
