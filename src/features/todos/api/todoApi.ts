import { apiClient } from "@core/api/client";
import type { Todo } from "@features/todos/types/todo.types";

export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await apiClient.get("/todos");
  return data;
};

export const createTodo = async (dto: Omit<Todo, "id">): Promise<Todo> => {
  const { data } = await apiClient.post("/todos", dto);
  return data;
};

export const patchTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await apiClient.put(`/todos/${todo.id}`, {
    id: todo.id,
    title: todo.title,
    completed: !todo.completed,
  });
  return data;
};
