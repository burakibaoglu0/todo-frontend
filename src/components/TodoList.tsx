import type { Todo } from "../types/todo";

type TodoListProps = {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
};

export default function TodoList({ todos, onToggle }: TodoListProps) {
  if (!todos.length) {
    return (
      <li className="text-center text-gray-400 italic">Henüz görev yok.</li>
    );
  }
  return (
    <ul className="space-y-4">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </ul>
  );
}

import TodoItem from "./TodoItem";
