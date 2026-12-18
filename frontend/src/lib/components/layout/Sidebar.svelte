<script lang="ts">
	import {
		SquareCheck,
		LayoutDashboard,
		ListTodo,
		Settings,
		Plus,
	} from "@lucide/svelte";

	import Button from "#lib/components/ui/button/button.svelte";
	import Separator from "#lib/components/ui/separator/separator.svelte";
</script>

<aside
	class="hidden w-60 shrink-0 border-r border-sidebar-border bg-sidebar md:flex md:flex-col"
>
	<div class="flex h-16 items-center gap-3 px-5">
		<div
			class="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"
		>
			<SquareCheck size={17} />
		</div>

		<span class="text-s mfont-semibold tracking-tight"> Taskie 📒</span>
	</div>

	<Separator />

	<div class="flex-1 space-y-7 px-3 py-6">
		<section>
			<p
				class="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
			>
				Workspace
			</p>

			<nav class="space-y-1">
				<Button
					href="/"
					variant="secondary"
					class="h-9 w-full justify-start gap-3 px-3 text-sm"
				>
					<LayoutDashboard size={16} />
					Overview
				</Button>

				<Button
					href="/#tasks"
					variant="ghost"
					class="h-9 w-full justify-start gap-3 px-3 text-sm text-muted-foreground"
				>
					<ListTodo size={16} />
					All tasks
				</Button>
			</nav>
		</section>

		<section>
			<p
				class="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
			>
				Quick actions
			</p>

			<Button
				href="/#new-task"
				variant="ghost"
				class="h-9 w-full justify-start gap-3 px-3 text-sm text-muted-foreground"
			>
				<Plus size={16} />
				New task
			</Button>
		</section>
	</div>

	<div class="p-3">
		<Separator class="mb-3" />

		<Button
			variant="ghost"
			class="h-9 w-full justify-start gap-3 px-3 text-sm text-muted-foreground"
		>
			<Settings size={16} />
			Settings
		</Button>
	</div>
</aside>
