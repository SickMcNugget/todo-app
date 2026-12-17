import type { Todo, CreateTodo, UpdateTodo } from "#lib/types/todo.ts";

const BASE_URL = "/api/todos";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const todosApi = {
  list: () => request<Todo[]>(BASE_URL),

  create: (todo: CreateTodo) =>
    request<Todo>(BASE_URL, {
      method: "POST",
      body: JSON.stringify(todo),
    }),

  update: (id: number, todo: UpdateTodo) =>
    request<Todo>(`${BASE_URL}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(todo),
    }),

  delete: (id: number) =>
    request<void>(`${BASE_URL}/${id}`, {
      method: "DELETE",
    }),
};
