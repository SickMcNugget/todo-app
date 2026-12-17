<script lang="ts">
	import { onMount } from "svelte";
	import { todosApi } from "#lib/api/todos.ts";
	import type { Todo } from "#lib/types/todo.ts";

	let todos = $state<Todo[]>([]);
	let newTitle = $state("");
	let loading = $state(true);
	let error = $state("");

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

	async function addTodo() {
		if (!newTitle.trim()) return;

		try {
			const todo = await todosApi.create({
				title: newTitle.trim(),
			});

			todos = [todo, ...todos];
			newTitle = "";
		} catch (e) {
			error = "Unable to create todo.";
		}
	}

	async function toggleTodo(todo: Todo) {
		try {
			const updated = await todosApi.update(todo.id, {
				completed: !todo.completed,
			});

			todos = todos.map((item) =>
				item.id === updated.id ? updated : item,
			);
		} catch (e) {
			error = "Unable to update todo.";
		}
	}

	async function deleteTodo(id: number) {
		try {
			await todosApi.delete(id);
			todos = todos.filter((todo) => todo.id !== id);
		} catch (e) {
			error = "Unable to delete todo.";
		}
	}
</script>

<svelte:head>
	<title>My Todos</title>
	<meta name="description" content="A simple todo application" />
</svelte:head>
<main class="mx-auto max-w-2xl p-8">
	<h1 class="mb-6 text-3xl font-bold">My Todos</h1>

	<form
		class="mb-6 flex gap-2"
		onsubmit={(event) => {
			event.preventDefault();
			addTodo();
		}}
	>
		<input
			class="min-w-0 flex-1 rounded-lg border px-4 py-2"
			bind:value={newTitle}
			placeholder="What needs doing?"
		/>
		<button
			class="rounded-lg bg-primary px-4 py-2 text-primary-foreground"
			type="submit"
		>
			Add
		</button>
	</form>

	{#if error}
		<p class="mb-4 text-destructive">{error}</p>
	{/if}

	{#if loading}
		<p>Loading todos...</p>
	{:else if todos.length === 0}
		<p class="text-muted-foreground">No todos yet. Add your first task!</p>
	{:else}
		<div class="space-y-2">
			{#each todos as todo (todo.id)}
				<div class="flex items-center gap-3 rounded-lg border p-4">
					<input
						type="checkbox"
						checked={todo.completed}
						onchange={() => toggleTodo(todo)}
					/>

					<span class:line-through={todo.completed} class="flex-1">
						{todo.title}
					</span>

					<button
						class="text-destructive"
						onclick={() => deleteTodo(todo.id)}
					>
						Delete
					</button>
				</div>
			{/each}
		</div>
	{/if}
</main>
