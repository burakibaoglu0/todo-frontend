import type { Todo } from "@features/todos/types/todo.types";
import { TodoItem } from "@features/todos/components/TodoItem";

interface Props {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
}

export function TodoList({ todos, onToggle }: Props) {
  if (!todos.length) {
    return (
      <div className="text-center text-blue-300 text-sm italic py-4">
        Kayıt yok
      </div>
    );
  }
  return (
    <ul className="divide-y divide-blue-800 border border-blue-800 rounded-lg bg-blue-950/60">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} />
      ))}
    </ul>
  );
}
