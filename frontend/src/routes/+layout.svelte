<script lang="ts">
	import { onMount } from "svelte";

	import Sidebar from "#lib/components/layout/Sidebar.svelte";
	import Topbar from "#lib/components/layout/Topbar.svelte";

	import "./layout.css";
	import favicon from "#lib/assets/favicon.svg";
	import type { LayoutProps } from "./$types";

	let { children }: LayoutProps = $props();

	type Theme = "light" | "dark";

	let theme = $state<Theme>("light");

	function setTheme(value: Theme) {
		theme = value;

		document.documentElement.classList.toggle("dark", value === "dark");

		localStorage.setItem("theme", value);
	}

	function toggleTheme() {
		setTheme(theme === "light" ? "dark" : "light");
	}

	onMount(() => {
		const savedTheme = localStorage.getItem("theme");

		const initialTheme: Theme = savedTheme === "dark" ? "dark" : "light";

		setTheme(initialTheme);
	});
</script>

<div class="flex min-h-screen bg-background text-foreground">
	<Sidebar />
	<div class="flex min-w-0 flex-1 flex-col">
		<Topbar {theme} {toggleTheme} />
		<main class="min-w-0 flex-1">
			{@render children()}
		</main>
	</div>
</div>

<svelte:head>
	<link rel="icon" href={favicon} />
	<script>
		try {
			const theme = localStorage.getItem("theme");
			if (theme === "dark") {
				document.documentElement.classList.add("dark");
			}
		} catch {}
	</script>
</svelte:head>
