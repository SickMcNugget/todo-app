<script lang="ts">
	import { onMount } from "svelte";

	import {
		ListTodo,
		Clock3,
		CircleCheck,
		ChartNoAxesColumnIncreasing,
	} from "@lucide/svelte";

	import { todosApi } from "#lib/api/todos.ts";
	import type { Todo } from "#lib/types/todo.ts";

	import Button from "#lib/components/ui/button/button.svelte";
	import { Card, CardContent } from "#lib/components/ui/card/index.ts";

	import StatCard from "#lib/components/dashboard/StatCard.svelte";
	import TodoItem from "#lib/components/todos/TodoItem.svelte";
	import TodoForm from "#lib/components/todos/TodoForm.svelte";

	type Filter = "all" | "active" | "completed";

	let todos = $state<Todo[]>([]);
	let loading = $state(true);
	let error = $state("");

	let filter = $state<Filter>("all");

	const completedCount = $derived(
		todos.filter((todo) => todo.completed).length,
	);

	const activeCount = $derived(todos.length - completedCount);

	const completionRate = $derived(
		todos.length === 0
			? 0
			: Math.round((completedCount / todos.length) * 100),
	);

	const filteredTodos = $derived(
		todos.filter((todo) => {
			switch (filter) {
				case "active":
					return !todo.completed;

				case "completed":
					return todo.completed;

				default:
					return true;
			}
		}),
	);

	const currentDate = new Intl.DateTimeFormat("en-AU", {
		weekday: "long",
		month: "long",
		day: "numeric",
	}).format(new Date());

	onMount(async () => {
		await loadTodos();
	});

	async function loadTodos() {
		try {
			loading = true;
			error = "";
			todos = await todosApi.list();
		} catch (e) {
			error = "Unable to load todos.";
		} finally {
			loading = false;
		}
	}

	async function addTodo(title: string): Promise<boolean> {
		try {
			error = "";

			const todo = await todosApi.create({ title });

			todos = [todo, ...todos];
			return true;
		} catch {
			error = "Unable to create todo.";
			return false;
		}
	}

	async function toggleTodo(todo: Todo) {
		try {
			error = "";

			const updated = await todosApi.update(todo.id, {
				completed: !todo.completed,
			});

			todos = todos.map((item) =>
				item.id === updated.id ? updated : item,
			);
		} catch {
			error = "Unable to update todo.";
		}
	}

	async function deleteTodo(id: number) {
		try {
			error = "";

			await todosApi.delete(id);

			todos = todos.filter((todo) => todo.id !== id);
		} catch {
			error = "Unable to delete todo.";
		}
	}
</script>

<svelte:head>
	<title>Overview | Taskflow</title>
	<meta
		name="description"
		content="Manage your tasks and track your productivity."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8 lg:py-10">
	<section class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-semibold tracking-tight">Overview</h1>

			<p class="mt-1 text-sm text-muted-foreground">
				Here's what's happening with your tasks.
			</p>
		</div>

		<p class="text-sm text-muted-foreground">
			{currentDate}
		</p>
	</section>

	<section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
		<StatCard
			title="Total tasks"
			value={todos.length}
			description="All your tasks"
			icon={ListTodo}
		/>

		<StatCard
			title="Active"
			value={activeCount}
			description="Tasks remaining"
			icon={Clock3}
		/>

		<StatCard
			title="Completed"
			value={completedCount}
			description="Tasks completed"
			icon={CircleCheck}
		/>

		<StatCard
			title="Completion"
			value={`${completionRate}%`}
			description="Overall completion rate"
			icon={ChartNoAxesColumnIncreasing}
		/>
	</section>

	<Card class="gap-4 py-5 shadow-none">
		<CardContent class="space-y-4">
			<div class="flex items-center justify-between">
				<div>
					<h2 class="text-sm font-semibold">Your progress</h2>

					<p class="mt-1 text-cs text-muted-foreground">
						Keep up the momentum!
					</p>
				</div>

				<span class="text-sm font-semibold">
					{completionRate}%
				</span>
			</div>

			<div
				class="h-2 overflow-hidden rounded-full bg-muted"
				role="progressbar"
				aria-valuenow={completionRate}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-label="Task completion"
			>
				<div
					class="h-full rounded-full bg-primary transition-all duration-500"
					style={`width: ${completionRate}%`}
				></div>
			</div>

			<p class="text-xs text-muted-foreground">
				{completedCount} of {todos.length} task completed
			</p>
		</CardContent>
	</Card>

	<section id="tasks" class="space-y-5">
		<div>
			<h2 class="text-lg font-semibold tracking-tight">Tasks</h2>

			<p class="mt-1 text-sm text-muted-foreground">
				Manage and organise your work.
			</p>
		</div>

		<TodoForm onAdd={addTodo} />

		{#if error}
			<div
				role="alert"
				class="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
			>
				{error}
			</div>
		{/if}

		<div class="flex items-center gap-1 border-b border-border pb-0">
			{#each [{ label: "All tasks", value: "all" }, { label: "Active", value: "active" }, { label: "Completed", value: "completed" }] as tab}
				<Button
					variant="ghost"
					size="sm"
					onclick={() => (filter = tab.value as Filter)}
					class={`relative rounded-none px-4 ${
						filter === tab.value
							? "font-semibold text-foreground after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:bg-primary"
							: "text-muted-foreground"
					}`}
					aria-pressed={filter === tab.value}
				>
					{tab.label}

					{#if filter === tab.value}
						<span class="sr-only">(selected)</span>
					{/if}
				</Button>
			{/each}
		</div>

		<div class="space-y-1">
			{#if loading}
				<div
					class="flex items-center justify-center py-16 text-sm text-muted-foreground"
				>
					Loading tasks...
				</div>
			{:else if filteredTodos.length === 0}
				<div
					class="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center"
				>
					<div
						class="mb-4 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground"
					>
						{#if filter === "completed"}
							<CircleCheck size={22} />
						{:else}
							<ListTodo size={22} />
						{/if}
					</div>

					<h3 class="text-sm font-medium">
						{#if filter === "completed"}
							No completed tasks
						{:else if filter === "active"}
							All caught up!
						{:else}
							No tasks yet
						{/if}
					</h3>

					<p class="mt-1 text-xs text-muted-foreground">
						{#if filter === "completed"}
							Completed tasks will appear here.
						{:else if filter === "active"}
							You've completed all your tasks.
						{:else}
							Add your first task to get started.
						{/if}
					</p>
				</div>
			{:else}
				<div class="space-y-1">
					{#each filteredTodos as todo (todo.id)}
						<TodoItem
							{todo}
							onToggle={toggleTodo}
							onDelete={deleteTodo}
						/>
					{/each}
				</div>
			{/if}
		</div>
	</section>
</div>
