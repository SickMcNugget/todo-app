export interface Todo {
	id: number;
	title: string;
	description: string | null;
	completed: boolean;
	priority: number;
	due_date: string | null;
	created_at: string;
	update_at: string;
}

export interface CreateTodo {
	title: string;
	description?: string | null;
	priority?: number;
	due_date?: string | null;
}

export interface UpdateTodo {
	title?: string;
	description?: string | null;
	completed?: boolean;
	priority?: number;
	due_date?: string | null;
}
